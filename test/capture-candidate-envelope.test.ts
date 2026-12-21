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

test("extraction rejects memory candidates with searchDescription and missing fields in-turn",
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

    // Assert: rejected in-turn with feedback naming both problems; overlap uses title + content.
    assert.deepEqual(result.errors, []);
    assert.equal((await f.queue.getJob(queued.jobId))?.status, "complete");
    assert.equal(extractionCalls, 2);
    const secondExtract = f.contexts[1]!;
    const rejection = secondExtract.messages.find(
      (message) => message.role === "toolResult" && message.isError &&
        message.toolName === "submit_capture_candidates",
    );
    assert.ok(rejection?.role === "toolResult");
    const feedback = JSON.stringify(rejection.content);
    assert.match(feedback, /searchDescription/);
    assert.match(feedback, /title.*keywords.*tags/);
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
    assert.ok(rejection?.role === "toolResult");
    assert.match(JSON.stringify(rejection.content), /keywords, tags/);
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
          candidates: [{
            id: "maint",
            kind: "maintenance",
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
    assert.match(JSON.stringify(correctionErrors[0]!.content), /searchDescription/);
    assert.match(JSON.stringify(correctionErrors[0]!.content), /keywords, tags/);
    assert.match(JSON.stringify(correctionErrors[1]!.content), /keywords, tags/);
  });

test("correction switching a maintenance item to create requires complete memory fields",
  async (t) => {
    // Arrange: a maintenance retirement hits 404, and correction tries to switch to create while
    // keeping kind:maintenance without memory fields.
    const maintenance = {
      id: "maint",
      kind: "maintenance" as const,
      searchDescription: "Temporary retry workaround",
      sourceEntryIds: ["user"],
    };
    let correctionSubmissions = 0;
    const f = await setup(t, (context) => {
      const name = taskName(context);
      if (name === "submit_capture_candidates") return { name, arguments: { candidates: [maintenance] } };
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
            candidate: maintenance,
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
    assert.ok(correctionError?.role === "toolResult");
    assert.match(JSON.stringify(correctionError.content), /title, content, context, keywords, tags/);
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
