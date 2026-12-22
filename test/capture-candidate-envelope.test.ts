import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import type { AssistantMessage, Context, Model } from "@earendil-works/pi-ai";
import { CaptureService } from "../src/capture.ts";
import type { CaptureSnapshot, ForgetfulClient, Memory, MemoryInput, SearchRequest } from "../src/contracts.ts";
import { ForgetfulHttpError } from "../src/http.ts";
import { PiMemoryModel } from "../src/model.ts";
import { DurableQueueStore } from "../src/queue.ts";
import { decodeProviderContext } from "./provider-context.ts";

const instanceId = "candidate-envelope";
const completeCandidate = {
  id: "fact",
  title: "Wave 41-42 outcome",
  content: "Wave 41 failed 2/4 on photo_invalid; wave 42 passed 4/4.",
  context: "Establishes SVG brand_mark photo_invalid defect.",
  keywords: ["waves", "photo_invalid"],
  tags: ["operations"],
  sourceEntryIds: ["user"],
};

type ToolReply = { name: string; arguments: unknown };

function taskName(context: Context): string {
  return context.tools!.find((tool) => tool.name.startsWith("submit_"))!.name;
}

function makeSnapshot(cwd: string): CaptureSnapshot {
  return {
    id: "envelope-snapshot",
    instanceId,
    mode: "auto",
    scope: "global",
    policy: "",
    modelVersion: "test",
    finalEntryId: "answer",
    createdAt: new Date().toISOString(),
    context: {
      cwd,
      repoName: "test/envelope",
      project: { id: 7, name: "Envelope", repo_name: "test/envelope" },
      sessionId: "session",
      branchId: "branch",
    },
    entries: [
      { id: "user", role: "user", text: "Wave 41 failed on SVG brand_mark; wave 42 passed 4/4." },
      { id: "answer", role: "assistant", text: "Recorded." },
    ],
  };
}

async function setup(t: TestContext, reply: (context: Context) => ToolReply) {
  const directory = await mkdtemp(join(tmpdir(), "capture-envelope-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const queue = new DurableQueueStore({ directory, instanceId });
  const created: MemoryInput[] = [];
  const searches: SearchRequest[] = [];
  const saved = new Map<number, Memory>();
  const client = {
    async listProjects() {
      return [{ id: 7, name: "Envelope", repo_name: "test/envelope" }];
    },
    async search(query: SearchRequest) {
      searches.push(query);
      return [];
    },
    async get(id: number) {
      const found = saved.get(id);
      if (!found) throw new ForgetfulHttpError("Not Found", 404, "Not Found");
      return found;
    },
    async create(input: MemoryInput) {
      created.push(input);
      const id = 100 + created.length;
      saved.set(id, { ...input, id, is_obsolete: false, linked_memory_ids: [] } as Memory);
      return { id, autoLinkedMemoryIds: [] };
    },
    async supersede(id: number, replacementId: number) {
      const old = saved.get(id);
      if (!old) throw new ForgetfulHttpError("Not Found", 404, "Not Found");
      saved.set(id, { ...old, is_obsolete: true, superseded_by: replacementId });
    },
    async obsolete(id: number) {
      const old = saved.get(id);
      if (!old) throw new ForgetfulHttpError("Not Found", 404, "Not Found");
      saved.set(id, { ...old, is_obsolete: true });
    },
    async getMemoryEntityIds() {
      return [];
    },
    knowledge: {
      async linkMemories() {},
      async linkEntityMemory() {},
      async updateMemory(id: number, input: Partial<Memory>) {
        const current = saved.get(id);
        if (current) saved.set(id, { ...current, ...input });
      },
    },
  } as unknown as ForgetfulClient;
  const contexts: Context[] = [];
  const model = new PiMemoryModel({
    find: () => ({
      provider: "test", id: "memory", maxTokens: 4_000, contextWindow: 100_000, input: ["text"],
    }) as Model<any>,
    complete: async (_model, context) => {
      contexts.push(structuredClone(context));
      const call = reply(context);
      return {
        role: "assistant", api: "test", provider: "test", model: "memory",
        content: [{ type: "toolCall", id: `call-${contexts.length}`, ...call }],
        stopReason: "toolUse", timestamp: Date.now(),
        usage: {
          input: 0, output: 0, cacheRead: 0, cacheWrite: 0, totalTokens: 0,
          cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
        },
      } as AssistantMessage;
    },
  }, { provider: "test", id: "memory" });
  return { directory, queue, client, created, searches, saved, contexts, model };
}

function diagnosticHeader(message: { role: string; content?: unknown } | undefined): string {
  assert.ok(message && message.role === "toolResult");
  const text = (message.content as Array<{ type: string; text?: string }>)
    .map((part) => part.text ?? "")
    .join("\n");
  return text.split("\n\nReceived arguments:\n")[0] ?? text;
}

test("extraction schema separates memory candidates from maintenance and requires memory keys",
  async (t) => {
    // Arrange: first extraction mimics qwen4 pairing kind:memory with searchDescription and
    // omitting title/keywords/tags; retry submits the complete memory without searchDescription.
    let extractionCalls = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") {
        extractionCalls++;
        if (extractionCalls === 1) {
          return {
            name,
            arguments: {
              candidates: [{
                content: completeCandidate.content,
                context: completeCandidate.context,
                importance: 8,
                sourceEntryIds: ["user"],
                kind: "memory",
                searchDescription: "wave 41 42 keyword dump that should not replace memory fields",
              }],
            },
          };
        }
        return { name, arguments: { candidates: [completeCandidate] } };
      }
      return { name, arguments: { action: "create", reason: "Novel wave defect." } };
    });
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });

    // Act.
    const queued = await service.enqueue(makeSnapshot(f.directory));
    const result = await service.checkpoint();

    // Assert: provider-facing schema requires memory keys and omits searchDescription/kind;
    // broken submission is rejected in-turn with exact diagnostic headers (not echoed args).
    assert.deepEqual(result.errors, []);
    assert.equal((await f.queue.getJob(queued.jobId))?.status, "complete");
    assert.equal(extractionCalls, 2);
    const submitTool = f.contexts[0]!.tools!.find((tool) =>
      tool.name === "submit_capture_candidates")!;
    const params = submitTool.parameters as any;
    assert.deepEqual(params.properties.candidates.items.required,
      ["title", "content", "context", "keywords", "tags", "sourceEntryIds"]);
    assert.equal(params.properties.candidates.items.properties.searchDescription, undefined);
    assert.equal(params.properties.candidates.items.properties.kind, undefined);
    assert.deepEqual(params.properties.maintenance.items.required,
      ["searchDescription", "sourceEntryIds"]);
    assert.equal(params.properties.maintenance.items.properties.title, undefined);
    assert.equal(params.properties.maintenance.items.properties.kind, undefined);

    const secondExtract = f.contexts[1]!;
    const rejection = secondExtract.messages.find(
      (message) => message.role === "toolResult" && message.isError &&
        message.toolName === "submit_capture_candidates",
    );
    const header = diagnosticHeader(rejection);
    assert.match(header, /searchDescription/);
    assert.match(header, /title.*keywords.*tags/);
    assert.equal(f.searches.length, 1);
    assert.equal(f.searches[0]!.query, `${completeCandidate.title}\n${completeCandidate.content}`);
    assert.equal(f.created.length, 1);
    assert.deepEqual(f.created[0]!.keywords, completeCandidate.keywords);
    assert.deepEqual(f.created[0]!.tags, completeCandidate.tags);
  });

test("extraction rejects omitted memory keys while forwarding malformed field values unchanged",
  async (t) => {
    // Arrange: omit keywords and tags first, then supply all five keys with server-rejected values.
    let extractionCalls = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") {
        extractionCalls++;
        if (extractionCalls === 1) {
          return {
            name,
            arguments: {
              candidates: [{
                id: "fact", title: " ", content: "Fact.", context: "", sourceEntryIds: ["user"],
              }],
            },
          };
        }
        return {
          name,
          arguments: {
            candidates: [{
              id: "fact", title: " ", content: "Fact.", context: "",
              keywords: "server validates", tags: [], sourceEntryIds: ["user"],
            }],
          },
        };
      }
      return { name, arguments: { action: "create", reason: "Server validates values." } };
    });
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });

    // Act.
    const queued = await service.enqueue(makeSnapshot(f.directory));
    const result = await service.checkpoint();

    // Assert: missing keys get immediate feedback; malformed values still pass through to Forgetful.
    assert.deepEqual(result.errors, []);
    assert.equal((await f.queue.getJob(queued.jobId))?.status, "complete");
    assert.equal(extractionCalls, 2);
    const rejection = f.contexts[1]!.messages.find(
      (message) => message.role === "toolResult" && message.isError,
    );
    assert.match(diagnosticHeader(rejection), /keywords, tags/);
    assert.equal(f.created.length, 1);
    assert.equal(f.created[0]!.title, " ");
    assert.equal(f.created[0]!.context, "");
    assert.equal(f.created[0]!.keywords as unknown, "server validates");
  });

test("overlap decision rejects create and supersede on maintenance-only candidates", async (t) => {
  // Arrange: maintenance candidate has searchDescription only, no memory payload fields.
  let decisionCalls = 0;
  const f = await setup(t, (context) => {
    const name = taskName(context);
    if (name === "submit_capture_candidates") {
      return {
        name,
        arguments: {
          candidates: [],
          maintenance: [{
            id: "maint",
            searchDescription: "Temporary retry workaround",
            sourceEntryIds: ["user"],
          }],
        },
      };
    }
    decisionCalls++;
    if (decisionCalls === 1) return { name, arguments: { action: "create", reason: "Try create" } };
    if (decisionCalls === 2) {
      return { name, arguments: { action: "supersede", conflictingMemoryId: 1, reason: "Try rep" } };
    }
    return { name, arguments: { action: "skip", reason: "No matching memory to retire." } };
  });
  const service = new CaptureService({
    queue: f.queue, client: f.client, model: f.model, instanceId,
  });

  // Act.
  const queued = await service.enqueue(makeSnapshot(f.directory));
  const result = await service.checkpoint();

  // Assert: create and supersede were both rejected in-turn; no memory write occurred.
  assert.deepEqual(result.errors, []);
  assert.equal((await f.queue.getJob(queued.jobId))?.status, "complete");
  assert.equal(decisionCalls, 3);
  assert.equal(f.created.length, 0);
  const finalDecisionContext = f.contexts.at(-1)!;
  const errors = finalDecisionContext.messages.filter(
    (message) => message.role === "toolResult" && message.isError &&
      message.toolName === "submit_capture_decision",
  );
  assert.equal(errors.length, 2);
  assert.match(JSON.stringify(errors[0]!.content), /maintenance-only/i);
  assert.match(JSON.stringify(errors[1]!.content), /maintenance-only/i);
});

test("correction of a legacy rejected candidate blocks searchDescription and missing keys in-turn",
  async (t) => {
    // Arrange: seed the exact Waves 41-42 persisted queue shape (kind:memory + searchDescription
    // + missing keywords/tags after an exhausted HTTP 400 cycle).
    let correctionSubmissions = 0;
    const legacyBroken = {
      id: "candidate-1",
      title: completeCandidate.title,
      content: completeCandidate.content,
      context: completeCandidate.context,
      importance: 8,
      sourceEntryIds: ["user"],
      kind: "memory",
      searchDescription: "giant keyword dump".repeat(100),
    };
    const f = await setup(t, (context) => {
      const name = taskName(context);
      assert.equal(name, "submit_capture_correction");
      if (!context.messages.some((message) =>
        message.role === "toolResult" && message.toolName === "report_capture_execution_failure")) {
        return { name: "report_capture_execution_failure", arguments: {} };
      }
      correctionSubmissions++;
      if (correctionSubmissions === 1) {
        // Attempt 1: verbatim copy of broken candidate (keeps searchDescription, drops keywords/tags)
        return {
          name,
          arguments: {
            candidate: legacyBroken,
            decision: { action: "create", reason: "Adding required keywords and tags." },
          },
        };
      }
      if (correctionSubmissions === 2) {
        // Attempt 2: drops searchDescription, still forgets keywords and tags.
        const { searchDescription: _sd, ...stillIncomplete } = legacyBroken;
        return { name, arguments: { candidate: stillIncomplete } };
      }
      // Attempt 3: omits searchDescription and provides all five memory fields.
      return {
        name,
        arguments: {
          candidate: { ...completeCandidate, id: "candidate-1", importance: 8 },
        },
      };
    });
    const queued = await f.queue.enqueue(makeSnapshot(f.directory));
    const serverError = 'Forgetful POST /api/v1/memories returned HTTP 400: ' +
      '{"error":[{"type":"missing","loc":["keywords"],"msg":"Field required"},' +
      '{"type":"missing","loc":["tags"],"msg":"Field required"}]}';
    const decision = { action: "create", reason: "New wave pair outcome." };
    await f.queue.checkpoint(queued.jobId, {
      extractedCandidates: [legacyBroken],
      candidateOutcomes: {
        "candidate-1": {
          stage: "decided",
          candidate: legacyBroken,
          decision,
          destinationProjectId: 7,
          creation: { status: "rejected", input: { title: legacyBroken.title }, error: serverError },
          executionFailure: serverError,
          correctionCycle: {
            cycle: 1,
            attempts: 3,
            phase: "exhausted",
            failureKind: "correctable",
            failure: {
              candidateId: "candidate-1",
              cycle: 1,
              attempt: 3,
              candidate: legacyBroken,
              decision,
              error: serverError,
            },
          },
        },
      },
    });

    // Act: reopen queue and drain once.
    const reopened = new DurableQueueStore({ directory: f.directory, instanceId });
    const service = new CaptureService({
      queue: reopened, client: f.client, model: f.model, instanceId,
    });
    const result = await service.checkpoint();

    // Assert: both broken resubmissions were rejected inside the same private turn; only the
    // complete corrected payload ever reached client.create().
    assert.deepEqual(result.errors, []);
    const job = (await reopened.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(correctionSubmissions, 3);
    assert.equal(f.created.length, 1);
    assert.deepEqual(f.created[0]!.keywords, completeCandidate.keywords);
    assert.deepEqual(f.created[0]!.tags, completeCandidate.tags);
    const correctionErrors = f.contexts.at(-1)!.messages.filter(
      (message) => message.role === "toolResult" && message.isError &&
        message.toolName === "submit_capture_correction",
    );
    assert.equal(correctionErrors.length, 2);
    assert.match(diagnosticHeader(correctionErrors[0]), /searchDescription/);
    assert.match(diagnosticHeader(correctionErrors[0]), /keywords, tags/);
    assert.match(diagnosticHeader(correctionErrors[1]), /keywords, tags/);
  });

test("correction switching a maintenance item to create requires complete memory fields",
  async (t) => {
    // Arrange: a maintenance retirement hits 404, and correction tries to switch to create while
    // submitting the maintenance branch instead of candidate.
    const maintenance = {
      id: "maint",
      searchDescription: "Temporary retry workaround",
      sourceEntryIds: ["user"],
    };
    let correctionSubmissions = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") {
        return { name, arguments: { candidates: [], maintenance: [maintenance] } };
      }
      if (name === "submit_capture_decision") {
        return {
          name,
          arguments: { action: "retire", conflictingMemoryIds: [999], reason: "No longer needed." },
        };
      }
      assert.equal(name, "submit_capture_correction");
      if (!context.messages.some((message) =>
        message.role === "toolResult" && message.toolName === "report_capture_execution_failure")) {
        return { name: "report_capture_execution_failure", arguments: {} };
      }
      correctionSubmissions++;
      if (correctionSubmissions === 1) {
        return {
          name,
          arguments: {
            maintenance,
            decision: { action: "create", reason: "Record the new state instead." },
          },
        };
      }
      return {
        name,
        arguments: {
          candidate: { ...completeCandidate, id: "maint" },
          decision: { action: "create", reason: "Record the new state instead." },
        },
      };
    });
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });

    // Act.
    const queued = await service.enqueue(makeSnapshot(f.directory));
    const result = await service.checkpoint();

    // Assert: missing memory fields rejected in-turn before any create call.
    assert.deepEqual(result.errors, []);
    assert.equal((await f.queue.getJob(queued.jobId))?.status, "complete");
    assert.equal(correctionSubmissions, 2);
    assert.equal(f.created.length, 1);
    const correctionError = f.contexts.at(-1)!.messages.find(
      (message) => message.role === "toolResult" && message.isError &&
        message.toolName === "submit_capture_correction",
    );
    assert.match(diagnosticHeader(correctionError), /title, content, context, keywords, tags/);
  });

test("overlap search ignores searchDescription on legacy memory candidates and avoids undefined",
  async (t) => {
    // Arrange: pre-seed two legacy extracted memory candidates from before this fix.
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_decisions") {
        return {
          name,
          arguments: {
            decisions: [
              { candidateId: "legacy-sd", action: "skip", reason: "Covered." },
              { candidateId: "legacy-partial", action: "skip", reason: "Covered." },
            ],
          },
        };
      }
      return { name, arguments: { action: "skip", reason: "Covered." } };
    });
    const queued = await f.queue.enqueue(makeSnapshot(f.directory));
    const legacyWithSd = {
      ...completeCandidate,
      id: "legacy-sd",
      kind: "memory",
      searchDescription: "bogus legacy search description",
    };
    const legacyPartial = {
      id: "legacy-partial",
      content: "Only content was saved.",
      sourceEntryIds: ["user"],
    };
    await f.queue.checkpoint(queued.jobId, {
      extractedCandidates: [legacyWithSd, legacyPartial],
      candidateOutcomes: {
        "legacy-sd": { stage: "extracted" },
        "legacy-partial": { stage: "extracted" },
      },
    });
    const reopened = new DurableQueueStore({ directory: f.directory, instanceId });
    const service = new CaptureService({
      queue: reopened, client: f.client, model: f.model, instanceId,
    });

    // Act.
    const result = await service.checkpoint();

    // Assert.
    assert.deepEqual(result.errors, []);
    assert.equal(f.searches.length, 2);
    assert.equal(f.searches[0]!.query, `${completeCandidate.title}\n${completeCandidate.content}`);
    assert.equal(f.searches[0]!.query_context, `${completeCandidate.context} Project 7`);
    assert.equal(f.searches[1]!.query, "Only content was saved.");
    assert.equal(f.searches[1]!.query_context, "Project 7");
    assert.doesNotMatch(JSON.stringify(f.searches), /undefined/);
  });

test("extraction deduplicates cross-array IDs and rejects blank or cross-branch maintenance fields",
  async (t) => {
    // Arrange: attempt 1 sends whitespace-only searchDescription; attempt 2 adds a forbidden memory
    // field on maintenance; attempt 3 submits colliding IDs across maintenance and candidates.
    let extractionCalls = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") {
        extractionCalls++;
        if (extractionCalls === 1) {
          return {
            name,
            arguments: {
              candidates: [],
              maintenance: [{ id: "dup", searchDescription: "   ", sourceEntryIds: ["user"] }],
            },
          };
        }
        if (extractionCalls === 2) {
          return {
            name,
            arguments: {
              candidates: [],
              maintenance: [{
                id: "dup",
                title: "Forbidden memory field",
                searchDescription: "Old retry workaround",
                sourceEntryIds: ["user"],
              }],
            },
          };
        }
        return {
          name,
          arguments: {
            candidates: [
              { ...completeCandidate, id: "dup" },
              { ...completeCandidate, id: undefined, title: "Second fact" },
              { ...completeCandidate, id: "candidate-2", title: "Explicit fallback collision" },
            ],
            maintenance: [
              { id: "dup", searchDescription: "Old retry workaround", sourceEntryIds: ["user"] },
            ],
          },
        };
      }
      if (name === "submit_capture_decisions") {
        const { input } = decodeProviderContext(context);
        const batch = input.candidates as Array<{ candidate: { id: string; kind?: string } }>;
        return {
          name,
          arguments: {
            decisions: batch.map(({ candidate }) => ({
              candidateId: candidate.id,
              action: candidate.kind === "maintenance" ? "skip" : "create",
              reason: candidate.kind === "maintenance" ? "Nothing to retire." : "Novel fact.",
            })),
          },
        };
      }
      const { input } = decodeProviderContext(context);
      const item = input.candidate as { kind?: string };
      return {
        name,
        arguments: item.kind === "maintenance"
          ? { action: "skip", reason: "Nothing to retire." }
          : { action: "create", reason: "Novel fact." },
      };
    });
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });

    // Act: four candidates take two passes under the four-call per-pass allowance.
    const queued = await service.enqueue(makeSnapshot(f.directory));
    const first = await service.checkpoint();
    assert.deepEqual(first.errors, []);
    const afterExtract = (await f.queue.getJob(queued.jobId))!;
    const extracted = afterExtract.extractedCandidates as Array<{ id: string; kind?: string }>;
    assert.deepEqual(
      extracted.map((item) => ({ id: item.id, kind: item.kind })),
      [
        { id: "dup", kind: "maintenance" },
        { id: "candidate-2-1", kind: undefined },
        { id: "candidate-3", kind: undefined },
        { id: "candidate-2", kind: undefined },
      ],
    );
    const result = await service.checkpoint();

    // Assert: first two bad maintenance envelopes failed in-turn; all 4 items kept exact IDs.
    assert.deepEqual(result.errors, []);
    const job = (await f.queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(extractionCalls, 3);
    const errors = f.contexts[2]!.messages.filter(
      (message) => message.role === "toolResult" && message.isError &&
        message.toolName === "submit_capture_candidates",
    );
    assert.equal(errors.length, 2);
    assert.match(diagnosticHeader(errors[0]), /nonblank searchDescription/i);
    assert.match(diagnosticHeader(errors[1]), /title|additional properties/i);
    assert.equal(f.created.length, 3);
  });

test("maintenance correction handles neither/both rejection and succeeds through PiMemoryModel",
  async (t) => {
    // Arrange: retire target 999 returns 404, entering submit_capture_correction through real
    // PiMemoryModel (which returns validate()'s output and must not fail double validation).
    const existing = {
      id: 42,
      title: "Temporary workaround",
      content: "Retry workaround",
      context: "Mitigation",
      keywords: ["retry"],
      tags: [],
      project_ids: [7],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const maintenance = {
      id: "maint",
      searchDescription: "Temporary retry workaround",
      sourceEntryIds: ["user"],
    };
    let correctionSubmissions = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") {
        return { name, arguments: { candidates: [], maintenance: [maintenance] } };
      }
      if (name === "submit_capture_decision") {
        return {
          name,
          arguments: { action: "retire", conflictingMemoryIds: [999], reason: "No longer needed." },
        };
      }
      assert.equal(name, "submit_capture_correction");
      if (!context.messages.some((message) =>
        message.role === "toolResult" && message.toolName === "report_capture_execution_failure")) {
        return { name: "report_capture_execution_failure", arguments: {} };
      }
      correctionSubmissions++;
      if (correctionSubmissions === 1) {
        return { name, arguments: { decision: { action: "retire", conflictingMemoryIds: [42],
          reason: "Fix target." } } };
      }
      if (correctionSubmissions === 2) {
        return { name, arguments: {
          candidate: { ...completeCandidate, id: "maint" },
          maintenance,
          decision: { action: "retire", conflictingMemoryIds: [42], reason: "Fix target." },
        } };
      }
      return { name, arguments: {
        maintenance,
        decision: { action: "retire", conflictingMemoryIds: [42], reason: "Fix target." },
      } };
    });
    f.saved.set(42, existing);
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });

    // Act.
    const queued = await service.enqueue(makeSnapshot(f.directory));
    const result = await service.checkpoint();

    // Assert: neither and both rejected in-turn; valid maintenance correction completes retirement.
    assert.deepEqual(result.errors, []);
    const job = (await f.queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(correctionSubmissions, 3);
    assert.equal(f.saved.get(42)?.is_obsolete, true);
    const correctionContext = f.contexts.at(-1)!;
    const draft = (decodeProviderContext(correctionContext).input as {
      candidate: Record<string, unknown>;
    }).candidate;
    assert.equal(draft.kind, undefined, "draftCandidate must omit internal kind");
    assert.equal(draft.searchDescription, maintenance.searchDescription);
    const errors = correctionContext.messages.filter(
      (message) => message.role === "toolResult" && message.isError &&
        message.toolName === "submit_capture_correction",
    );
    assert.equal(errors.length, 2);
    assert.match(diagnosticHeader(errors[0]), /either candidate.*or maintenance/i);
    assert.match(diagnosticHeader(errors[1]), /either candidate.*or maintenance/i);
  });

test("rejected maintenance merge can be abandoned with skip without inventing replacement content",
  async (t) => {
    // Arrange: maintenance merge POST rejects with HTTP 400; model abandons via maintenance + skip.
    const existing = {
      id: 50,
      title: "Existing policy",
      content: "Original durable policy.",
      context: "Adopted",
      keywords: ["policy"],
      tags: [],
      project_ids: [7],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const maintenance = {
      id: "maint",
      searchDescription: "Consolidate policy",
      sourceEntryIds: ["user"],
    };
    let createAttempts = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") {
        return { name, arguments: { candidates: [], maintenance: [maintenance] } };
      }
      if (name === "submit_capture_decision") {
        return { name, arguments: { action: "merge", conflictingMemoryIds: [50],
          reason: "Try consolidating." } };
      }
      if (name === "submit_capture_merge") {
        return { name, arguments: {
          title: "Consolidated policy", content: "Too long", context: "Combined",
          keywords: ["policy"], tags: [],
        } };
      }
      assert.equal(name, "submit_capture_correction");
      if (!context.messages.some((message) =>
        message.role === "toolResult" && message.toolName === "report_capture_execution_failure")) {
        return { name: "report_capture_execution_failure", arguments: {} };
      }
      return { name, arguments: {
        maintenance,
        decision: { action: "skip", reason: "Cannot consolidate without losing constraints." },
      } };
    });
    f.saved.set(50, existing);
    f.client.create = async () => {
      createAttempts++;
      throw new ForgetfulHttpError("HTTP 400: content too long", 400, "content too long");
    };
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });

    // Act.
    const queued = await service.enqueue(makeSnapshot(f.directory));
    const result = await service.checkpoint();

    // Assert: merge abandoned cleanly; existing memory untouched; no invented create.
    assert.deepEqual(result.errors, []);
    const job = (await f.queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(createAttempts, 1);
    assert.equal((job.candidateOutcomes.maint as { stage: string }).stage, "skipped");
    assert.equal(f.saved.get(50)?.is_obsolete, false);
  });

test("legacy maintenance item with partial resource writes retains resource keys in correction",
  async (t) => {
    // Arrange: seed a persisted legacy maintenance candidate whose merge memory already completed
    // and whose document write was rejected with HTTP 400.
    const existing = {
      id: 60,
      title: "Existing policy",
      content: "Original policy.",
      context: "Adopted",
      keywords: ["policy"],
      tags: [],
      project_ids: [7],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const replacement = {
      id: 61,
      title: "Merged policy",
      content: "Merged policy content.",
      context: "Adopted",
      keywords: ["policy"],
      tags: [],
      project_ids: [7],
      document_ids: [] as number[],
      code_artifact_ids: [] as number[],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const legacyMaintenance = {
      id: "maint",
      kind: "maintenance" as const,
      searchDescription: "Consolidate policy",
      sourceEntryIds: ["user"],
      entities: [{
        key: "svc",
        sourceEntryIds: ["user"],
        input: { name: "Policy service", entity_type: "System" },
      }],
      documents: [{
        key: "doc-1",
        sourceEntryIds: ["user"],
        input: { title: null, description: "Rationale", content: "Details" },
      }],
    };
    const fixedDoc = {
      key: "doc-1",
      sourceEntryIds: ["user"],
      input: { title: "Policy rationale", description: "Rationale", content: "Details" },
    };
    const createdDocs: unknown[] = [];
    let createdEntities = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      assert.equal(name, "submit_capture_correction");
      if (!context.messages.some((message) =>
        message.role === "toolResult" && message.toolName === "report_capture_execution_failure")) {
        return { name: "report_capture_execution_failure", arguments: {} };
      }
      return {
        name,
        arguments: {
          maintenance: {
            id: "maint",
            searchDescription: legacyMaintenance.searchDescription,
            sourceEntryIds: ["user"],
            entities: legacyMaintenance.entities,
            documents: [fixedDoc],
          },
        },
      };
    });
    f.saved.set(60, existing);
    f.saved.set(61, replacement);
    (f.client as any).getDocument = async (id: number) => ({ id, title: "Policy rationale",
      description: "Rationale", content: "Details", project_id: 7 });
    (f.client as any).knowledge = {
      ...(f.client as any).knowledge,
      async createEntity() {
        createdEntities++;
        return { id: 999 };
      },
      async getEntity(id: number) {
        return { id, name: "Policy service", entity_type: "System", project_ids: [7] };
      },
      async createDocument(input: unknown) {
        createdDocs.push(input);
        return { id: 701 };
      },
      async getDocument(id: number) {
        return { id, title: "Policy rationale", description: "Rationale", content: "Details",
          project_id: 7 };
      },
    };
    const queued = await f.queue.enqueue(makeSnapshot(f.directory));
    const decision = { action: "merge", conflictingMemoryIds: [60], reason: "Consolidate." };
    const serverError = "Forgetful POST /api/v1/documents returned HTTP 400: title required";
    await f.queue.checkpoint(queued.jobId, {
      extractedCandidates: [legacyMaintenance],
      candidateOutcomes: {
        maint: {
          stage: "merge-created",
          action: "merge",
          candidate: legacyMaintenance,
          decision,
          destinationProjectId: 7,
          replacementId: 61,
          memoryId: 61,
          creation: { status: "completed", memoryId: 61 },
          mergePlan: {
            candidate: {
              id: "maint",
              title: replacement.title,
              content: replacement.content,
              context: replacement.context,
              keywords: replacement.keywords,
              tags: replacement.tags,
              sourceEntryIds: ["user"],
              entities: legacyMaintenance.entities,
              documents: legacyMaintenance.documents,
            },
            memories: [existing],
            connections: {
              memoryIds: [], entityIds: [], documentIds: [], codeArtifactIds: [], fileIds: [],
              receipts: {},
            },
          },
          knowledgeState: {
            entities: [{ key: "svc", id: 501 }],
            documents: [],
            codeArtifacts: [],
            relationships: [],
            entityMemoryLinks: [],
            pendingCreates: [],
            attachmentsApplied: false,
            failure: { kind: "document", key: "doc-1", input: legacyMaintenance.documents[0]!.input,
              error: serverError },
          },
          executionFailure: serverError,
          correctionCycle: {
            cycle: 1,
            attempts: 1,
            phase: "needs-review",
            failureKind: "correctable",
            failure: { candidateId: "maint", cycle: 1, attempt: 1, error: serverError },
          },
        },
      },
    });

    // Act: reopen queue and drain once.
    const reopened = new DurableQueueStore({ directory: f.directory, instanceId });
    const service = new CaptureService({
      queue: reopened, client: f.client, model: f.model, instanceId,
    });
    const result = await service.checkpoint();

    // Assert: completed entity receipt is not replayed; corrected document payload is sent once.
    assert.deepEqual(result.errors, []);
    const job = (await reopened.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(f.created.length, 0, "Completed replacement memory must never be replayed");
    assert.equal(createdEntities, 0, "Completed entity receipt must never be replayed");
    assert.equal(createdDocs.length, 1);
    assert.deepEqual(createdDocs[0], {
      title: "Policy rationale",
      description: "Rationale",
      content: "Details",
      project_id: 7,
      source_repo: "test/envelope",
    });
    assert.deepEqual(f.saved.get(61)?.document_ids, [701]);
    assert.equal(f.saved.get(60)?.is_obsolete, true);
  });

test("maintenance merge retains maintenance origin across repeated HTTP 400 rejections and reopen",
  async (t) => {
    // Arrange: a maintenance merge fails HTTP 400 twice (first composition, then first correction),
    // reopens from disk between corrections, and abandons via maintenance + skip on correction #2.
    const existing = {
      id: 70,
      title: "Existing policy",
      content: "Original durable policy.",
      context: "Adopted",
      keywords: ["policy"],
      tags: [],
      project_ids: [7],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const maintenance = {
      id: "maint",
      searchDescription: "Consolidate policy",
      sourceEntryIds: ["user"],
    };
    let createAttempts = 0;
    let corrections = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") {
        return { name, arguments: { candidates: [], maintenance: [maintenance] } };
      }
      if (name === "submit_capture_decision") {
        return { name, arguments: { action: "merge", conflictingMemoryIds: [70],
          reason: "Try consolidating." } };
      }
      if (name === "submit_capture_merge") {
        return { name, arguments: {
          title: "Consolidated policy", content: "Still too long 1", context: "Combined",
          keywords: ["policy"], tags: [],
        } };
      }
      assert.equal(name, "submit_capture_correction");
      if (!context.messages.some((message) =>
        message.role === "toolResult" && message.toolName === "report_capture_execution_failure")) {
        return { name: "report_capture_execution_failure", arguments: {} };
      }
      corrections++;
      if (corrections === 1) {
        return { name, arguments: {
          candidate: {
            id: "maint",
            title: "Consolidated policy",
            content: "Still too long 2",
            context: "Combined",
            keywords: ["policy"],
            tags: [],
            sourceEntryIds: ["user"],
          },
        } };
      }
      return { name, arguments: {
        maintenance,
        decision: { action: "skip", reason: "Second trim still over limit; keep original." },
      } };
    });
    f.saved.set(70, existing);
    f.client.create = async () => {
      createAttempts++;
      throw new ForgetfulHttpError(
        `HTTP 400: content too long (attempt ${createAttempts})`,
        400,
        "content too long",
      );
    };

    // Act: pass 1 runs extract + decide + compose + correction #1 (budget 4), leaving the second
    // HTTP 400 rejection persisted on disk; pass 2 reopens the queue and abandons via maintenance.
    const firstService = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId, maxModelCalls: 4,
    });
    const queued = await firstService.enqueue(makeSnapshot(f.directory));
    const first = await firstService.checkpoint();
    assert.deepEqual(first.errors, []);
    const afterFirst = (await f.queue.getJob(queued.jobId))!;
    assert.equal(afterFirst.status, "pending");
    assert.equal(createAttempts, 2);
    assert.equal(corrections, 1);
    assert.equal((afterFirst.extractedCandidates?.[0] as any)?.kind, "maintenance");
    assert.equal((afterFirst.extractedCandidates?.[0] as any)?.searchDescription,
      maintenance.searchDescription);

    const reopened = new DurableQueueStore({ directory: f.directory, instanceId });
    const secondService = new CaptureService({
      queue: reopened, client: f.client, model: f.model, instanceId, maxModelCalls: 4,
    });
    const second = await secondService.checkpoint();

    // Assert: correction #2 still allowed the maintenance branch and abandoned cleanly.
    assert.deepEqual(second.errors, []);
    const finalJob = (await reopened.getJob(queued.jobId))!;
    assert.equal(finalJob.status, "complete", finalJob.lastError);
    assert.equal(corrections, 2);
    assert.equal(createAttempts, 2);
    assert.equal((finalJob.candidateOutcomes.maint as { stage: string }).stage, "skipped");
    assert.equal(f.saved.get(70)?.is_obsolete, false);
  });

test("overlap decision rejects merge/retire without targets or reason and supersede without targets in-turn",
  async (t) => {
    const existing = {
      id: 80,
      title: "Kitchen SEO",
      content: "Kitchen page lacks local keywords.",
      context: "Audit",
      keywords: ["seo"],
      tags: ["seo"],
      project_ids: [7],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const candidate = {
      id: "kitchen-gap",
      title: "Kitchen SEO and GBP gap",
      content: "Kitchen page lacks Garstang keywords and GBP needs updates.",
      context: "Updated SEO audit",
      keywords: ["seo", "garstang"],
      tags: ["seo"],
      sourceEntryIds: ["user"],
    };
    const rejectedPayloads = [
      { action: "merge", conflictingMemoryId: 80 },
      { action: "merge", reason: "Combine SEO findings." },
      { action: "retire", conflictingMemoryId: 80 },
      { action: "supersede", reason: "Replaced by newer audit." },
    ];
    for (const badDecision of rejectedPayloads) {
      let decisionCalls = 0;
      const f = await setup(t, (context) => {
        const name = taskName(context);
        if (name === "submit_capture_candidates") {
          return { name, arguments: { candidates: [candidate] } };
        }
        if (name === "submit_capture_decision") {
          decisionCalls++;
          if (decisionCalls === 1) return { name, arguments: badDecision };
          return {
            name,
            arguments: {
              action: "merge",
              conflictingMemoryId: 80,
              reason: "Combine keyword audit with GBP guidance.",
            },
          };
        }
        assert.equal(name, "submit_capture_merge");
        return {
          name,
          arguments: {
            title: "Kitchen SEO and GBP gap",
            content: "Combined kitchen page keyword audit and GBP guidance.",
            context: "Consolidated SEO audit",
            keywords: ["seo", "garstang"],
            tags: ["seo"],
          },
        };
      });
      f.saved.set(80, existing);
      const service = new CaptureService({
        queue: f.queue, client: f.client, model: f.model, instanceId,
      });

      const queued = await service.enqueue(makeSnapshot(f.directory));
      const result = await service.checkpoint();

      assert.deepEqual(result.errors, [], `Failed for ${JSON.stringify(badDecision)}`);
      assert.equal(decisionCalls, 2, `Expected immediate retry for ${JSON.stringify(badDecision)}`);
      const job = (await f.queue.getJob(queued.jobId))!;
      assert.equal(job.status, "complete", job.lastError);
      assert.equal(job.attempts, 1);
      assert.equal(f.saved.get(80)?.is_obsolete, true);
    }
  });

test("persisted legacy merge missing reason cannot pass submit_capture_correction without adding reason",
  async (t) => {
    const existing = {
      id: 81,
      title: "Kitchen SEO",
      content: "Kitchen page lacks local keywords.",
      context: "Audit",
      keywords: ["seo"],
      tags: ["seo"],
      project_ids: [7],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const candidate = {
      id: "kitchen-gap",
      title: "Kitchen SEO and GBP gap",
      content: "Kitchen page lacks Garstang keywords and GBP needs updates.",
      context: "Updated SEO audit",
      keywords: ["seo", "garstang"],
      tags: ["seo"],
      sourceEntryIds: ["user"],
    };
    let correctionSubmissions = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_merge") {
        return {
          name,
          arguments: {
            title: "Kitchen SEO and GBP gap",
            content: "Combined kitchen page keyword audit and GBP guidance.",
            context: "Consolidated SEO audit",
            keywords: ["seo", "garstang"],
            tags: ["seo"],
          },
        };
      }
      assert.equal(name, "submit_capture_correction");
      if (!context.messages.some((message) =>
        message.role === "toolResult" && message.toolName === "report_capture_execution_failure")) {
        return { name: "report_capture_execution_failure", arguments: {} };
      }
      correctionSubmissions++;
      if (correctionSubmissions === 1) {
        // Resubmit merge still missing reason — must be rejected immediately in-turn.
        return {
          name,
          arguments: {
            candidate,
            decision: { action: "merge", conflictingMemoryId: 81 },
          },
        };
      }
      return {
        name,
        arguments: {
          candidate,
          decision: {
            action: "merge",
            conflictingMemoryId: 81,
            reason: "Merge adds GBP actions to existing keyword audit.",
          },
        },
      };
    });
    f.saved.set(81, existing);
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });
    const queued = await service.enqueue(makeSnapshot(f.directory));
    await f.queue.checkpoint(queued.jobId, {
      extractedCandidates: [candidate as any],
      candidateOutcomes: {
        "kitchen-gap": {
          stage: "decided",
          candidate,
          destinationProjectId: 7,
          decision: { action: "merge", conflictingMemoryId: 81 },
        },
      },
    });

    const result = await service.checkpoint();

    assert.deepEqual(result.errors, []);
    assert.equal(correctionSubmissions, 2);
    const job = (await f.queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(job.attempts, 1);
    assert.equal(f.saved.get(81)?.is_obsolete, true);
    const correctionFeedback = f.contexts.flatMap((ctx) => ctx.messages).filter((m) =>
      m.role === "toolResult" && m.isError && m.toolName === "submit_capture_correction");
    assert.equal(correctionFeedback.length, 1);
    assert.match(JSON.stringify(correctionFeedback[0].content), /Merge requires a nonblank reason/);
  });

test("batch overlap rejects whitespace-only merge reason and missing targets in-turn",
  async (t) => {
    const existing = {
      id: 82,
      title: "Kitchen SEO",
      content: "Kitchen page lacks local keywords.",
      context: "Audit",
      keywords: ["seo"],
      tags: ["seo"],
      project_ids: [7],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const c1 = {
      id: "cand-merge",
      title: "Kitchen SEO and GBP gap",
      content: "Kitchen page lacks Garstang keywords and GBP needs updates.",
      context: "Updated SEO audit",
      keywords: ["seo", "garstang"],
      tags: ["seo"],
      sourceEntryIds: ["user"],
    };
    const c2 = {
      id: "cand-create",
      title: "Separate durable fact",
      content: "Store analytics separately from search console verification.",
      context: "SEO infrastructure",
      keywords: ["analytics"],
      tags: ["seo"],
      sourceEntryIds: ["user"],
    };
    let batchCalls = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") {
        return { name, arguments: { candidates: [c1, c2] } };
      }
      if (name === "submit_capture_decisions") {
        batchCalls++;
        if (batchCalls === 1) {
          return {
            name,
            arguments: {
              decisions: [
                { candidateId: "cand-merge", action: "merge", conflictingMemoryId: 82, reason: "   " },
                { candidateId: "cand-create", action: "create", reason: "Distinct fact." },
              ],
            },
          };
        }
        return {
          name,
          arguments: {
            decisions: [
              {
                candidateId: "cand-merge",
                action: "merge",
                conflictingMemoryId: 82,
                reason: "Combine keyword audit with GBP actions.",
              },
              { candidateId: "cand-create", action: "create", reason: "Distinct fact." },
            ],
          },
        };
      }
      if (name === "submit_capture_links") {
        const { input } = decodeProviderContext(context);
        const items = (input as {
          candidates: Array<{ candidateId: string; memories: Array<{ id: number }> }>;
        }).candidates;
        return {
          name,
          arguments: {
            reviews: items.map((c) => ({
              candidateId: c.candidateId,
              decisions: c.memories.map((m) => ({
                memoryId: m.id,
                action: "ignore",
                reason: "Distinct topics.",
              })),
            })),
          },
        };
      }
      assert.equal(name, "submit_capture_merge");
      return {
        name,
        arguments: {
          title: "Kitchen SEO and GBP gap",
          content: "Combined kitchen keyword audit and GBP actions.",
          context: "Consolidated SEO audit",
          keywords: ["seo", "garstang"],
          tags: ["seo"],
        },
      };
    });
    f.client.knowledge = {
      ...f.client.knowledge,
      unlinkMemories: async () => undefined,
      linkMemories: async () => undefined,
    } as any;
    f.saved.set(82, existing);
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });

    const queued = await service.enqueue(makeSnapshot(f.directory));
    const result = await service.checkpoint();

    assert.deepEqual(result.errors, []);
    assert.equal(batchCalls, 2);
    const job = (await f.queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(f.saved.get(82)?.is_obsolete, true);
    const batchCtx = f.contexts.findLast((ctx) =>
      ctx.tools?.some((tool) => tool.name === "submit_capture_decisions"))!;
    const batchErrors = batchCtx.messages.filter((m) =>
      m.role === "toolResult" && m.isError && m.toolName === "submit_capture_decisions");
    assert.equal(batchErrors.length, 1);
    assert.match(JSON.stringify(batchErrors[0].content), /Merge requires a nonblank reason/);
  });

test("correction rejects omitted invalid legacy decision and self-enrichment even with altered ID",
  async (t) => {
    const existing = {
      id: 83,
      title: "Kitchen SEO",
      content: "Kitchen page lacks local keywords.",
      context: "Audit",
      keywords: ["seo"],
      tags: ["seo"],
      project_ids: [7],
      is_obsolete: false,
      linked_memory_ids: [],
    } as unknown as Memory;
    const candidate = {
      id: "kitchen-gap",
      title: "Kitchen SEO and GBP gap",
      content: "Kitchen page lacks Garstang keywords and GBP needs updates.",
      context: "Updated SEO audit",
      keywords: ["seo", "garstang"],
      tags: ["seo"],
      sourceEntryIds: ["user"],
    };
    const { id: _omitted, ...candidateWithoutId } = candidate;
    let correctionSubmissions = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      assert.equal(name, "submit_capture_correction");
      if (!context.messages.some((message) =>
        message.role === "toolResult" && message.toolName === "report_capture_execution_failure")) {
        return { name: "report_capture_execution_failure", arguments: {} };
      }
      correctionSubmissions++;
      if (correctionSubmissions === 1) {
        // Omit decision: must still validate and reject the persisted invalid merge decision.
        return { name, arguments: { candidate: candidateWithoutId } };
      }
      if (correctionSubmissions === 2) {
        // Attempt self-enrichment while changing candidate.id: must be rejected against persisted ID.
        return {
          name,
          arguments: {
            candidate: { ...candidateWithoutId, id: "renamed-id" },
            decision: {
              action: "skip",
              enrich: true,
              equivalentCandidateId: "kitchen-gap",
            },
          },
        };
      }
      return {
        name,
        arguments: {
          candidate,
          decision: { action: "skip", memoryId: 83, reason: "Already covered." },
        },
      };
    });
    f.saved.set(83, existing);
    const service = new CaptureService({
      queue: f.queue, client: f.client, model: f.model, instanceId,
    });
    const queued = await service.enqueue(makeSnapshot(f.directory));
    await f.queue.checkpoint(queued.jobId, {
      extractedCandidates: [candidate as any],
      candidateOutcomes: {
        "kitchen-gap": {
          stage: "decided",
          candidate,
          destinationProjectId: 7,
          decision: { action: "merge", conflictingMemoryId: 83 },
        },
      },
    });

    const result = await service.checkpoint();

    assert.deepEqual(result.errors, []);
    assert.equal(correctionSubmissions, 3);
    const job = (await f.queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    const feedback = f.contexts.at(-1)!.messages.filter((m) =>
      m.role === "toolResult" && m.isError && m.toolName === "submit_capture_correction");
    assert.equal(feedback.length, 2);
    assert.match(JSON.stringify(feedback[0].content), /Merge requires a nonblank reason/);
    assert.match(JSON.stringify(feedback[1].content), /cannot target the same candidate/i);
  });
