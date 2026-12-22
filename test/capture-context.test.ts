import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { ModelRegistry, ModelRuntime, SessionManager } from "@earendil-works/pi-coding-agent";
import {
  createAssistantMessageEventStream, type AssistantMessage, type Context, type JsonObject,
} from "@earendil-works/pi-ai";
import { CaptureService } from "../src/capture.ts";
import { ApiForgetfulClient } from "../src/http.ts";
import { PiMemoryModel } from "../src/model.ts";
import { DurableQueueStore } from "../src/queue.ts";
import {
  buildCaptureSnapshot, compactCaptureSnapshot, reuseCaptureHistory,
} from "../src/snapshot.ts";
import type { ForgetfulClient, ModelRequest } from "../src/contracts.ts";
import { decodeProviderContext, providerTools } from "./provider-context.ts";

function answer(text: string): AssistantMessage {
  return {
    role: "assistant", content: [{ type: "text", text }], api: "openai-completions",
    provider: "test", model: "memory", timestamp: Date.now(), stopReason: "stop",
    usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, totalTokens: 0,
      cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 } },
  };
}

test("capture receives the whole pinned conversation, not the watermark delta", async (t) => {
  // Arrange: real Pi history has early evidence and more than the old 100-entry cutoff.
  const directory = await mkdtemp(join(tmpdir(), "pi-capture-context-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const session = SessionManager.inMemory(directory);
  const early = session.appendMessage({ role: "user", timestamp: 1,
    content: "Keep the shipping change provisional until the carrier confirms it." });
  const marker = session.appendMessage(answer("The qualification is recorded."));
  for (let index = 0; index < 110; index++) {
    session.appendMessage({ role: "user", timestamp: index + 2,
      content: `Discussion item ${index}; no adopted change.` });
  }
  session.appendMessage({ ...answer("Checking the carrier note."), stopReason: "toolUse",
    content: [{ type: "toolCall", id: "check-note", name: "read",
      arguments: { path: "carrier.txt" } }] });
  session.appendMessage({ role: "toolResult", toolCallId: "check-note", toolName: "read",
    content: [{ type: "text", text: "Carrier confirmation unavailable: HTTP 503." }],
    isError: true, timestamp: 200 });
  session.appendMessage({ role: "user", timestamp: 201,
    content: "There is still no confirmation. Keep the earlier qualification." });
  const last = session.appendMessage(answer("The shipping plan remains provisional."));
  const result = buildCaptureSnapshot({ session, instanceId: "isolated", mode: "observe",
    scope: "project", policy: "", modelVersion: "test/memory", afterEntryId: marker,
    context: { cwd: directory, project: { id: 1, name: "Shipping" },
      sessionId: session.getSessionId(), branchId: "active" } });
  assert.equal(result.status, "ready");
  if (result.status !== "ready") return;
  const seen: ModelRequest[] = [];
  const queue = new DurableQueueStore({ directory, instanceId: "isolated" });
  const capture = new CaptureService({ queue, instanceId: "isolated",
    client: {} as ForgetfulClient, getMode: () => "observe",
    model: { async complete(request) { seen.push(request); return { candidates: [] }; } } });

  // Act: enqueue, reopen the queue, then run capture at the public service boundary.
  const queued = await capture.enqueue(result.snapshot);
  const reopened = new DurableQueueStore({ directory, instanceId: "isolated" });
  const persisted = await reopened.getJob(queued.jobId);
  assert.ok(persisted);
  await capture.checkpoint();

  // Assert: complete history and original failed-tool metadata reach the model, once.
  assert.equal(seen.length, 1);
  const conversation = seen[0]!.conversation as Array<Record<string, any>>;
  assert.ok(conversation, "a separate full conversation must be supplied");
  assert.equal(conversation[0]?.id, early);
  assert.equal(conversation.at(-1)?.id, last);
  assert.ok(conversation.length > 100);
  assert.match(JSON.stringify(conversation), /provisional until the carrier confirms/);
  const call = conversation.find((entry) => entry.message?.content?.[0]?.id === "check-note");
  assert.deepEqual(call?.message.content[0].arguments, { path: "carrier.txt" });
  const failed = conversation.find((entry) => entry.message?.role === "toolResult");
  assert.ok(failed);
  assert.equal(failed.message.toolCallId, "check-note");
  assert.equal(failed?.message.isError, true);
  assert.match(JSON.stringify(failed), /HTTP 503/);
  const input = seen[0]!.input as Record<string, unknown>;
  assert.equal(input.processedThroughEntryId, marker);
  const eligible = input.eligibleEvidence as Array<{ id: string; role: string; isError?: boolean }>;
  assert.ok(!eligible.some((entry) => entry.role === "assistant"),
    "contextual assistant claims must not be advertised as eligible source citations");
  assert.ok(eligible.some((entry) => entry.id === early));
  assert.ok(eligible.some((entry) => entry.id === failed.id && entry.isError === true));
  assert.ok(!("entries" in input), "do not duplicate the transcript inside task metadata");
  assert.equal(persisted.snapshot.entries[0]?.id, early);
});

test("capture omits assistant thinking traces from model history while preserving pinned originals and evidence reads",
  async (t) => {
    // Arrange: real session containing assistant thinking blocks, signatures, and normal payloads.
    const directory = await mkdtemp(join(tmpdir(), "pi-capture-thinking-"));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const session = SessionManager.inMemory(directory);
    session.appendMessage({
      role: "user",
      timestamp: 1,
      content: "User note mentioning thinking: USER_PAYLOAD_THINKING.",
    });
    const assistantId = session.appendMessage({
      ...answer(""),
      stopReason: "toolUse",
      content: [
        { type: "thinking", thinking: "PRIVATE_MAIN_AGENT_COT", thinkingSignature: "SIG_THINK" },
        {
          type: "thinking",
          thinking: null as unknown as string,
          thinkingSignature: "SIG_MALFORMED",
        },
        { type: "text", text: "VISIBLE_ASSISTANT_TEXT", textSignature: "SIG_TEXT" },
        {
          type: "toolCall",
          id: "call-1",
          name: "bash",
          arguments: {
            note: "TOOL_ARG_THINKING",
            nested: { type: "thinking", thinking: "PAYLOAD_NESTED_THINKING" },
          },
          thoughtSignature: "SIG_TOOL",
        },
      ],
    });
    session.appendMessage({
      role: "toolResult",
      toolCallId: "call-1",
      toolName: "bash",
      content: [{ type: "text", text: "TOOL_OUTPUT" }],
      isError: false,
      timestamp: 2,
    });
    session.appendMessage({
      ...answer(""),
      stopReason: "stop",
      content: [
        { type: "thinking", thinking: "FINAL_COT_ONLY" },
        { type: "text", text: "Done." },
      ],
    });

    const built = buildCaptureSnapshot({
      session,
      instanceId: "thinking-test",
      mode: "observe",
      scope: "project",
      policy: "",
      modelVersion: "thinking-test/memory",
      context: {
        cwd: directory,
        project: { id: 1, name: "Thinking" },
        sessionId: session.getSessionId(),
        branchId: "main",
      },
    });
    assert.equal(built.status, "ready");
    if (built.status !== "ready") return;
    const original = structuredClone(built.snapshot);

    const contexts: Context[] = [];
    const runtime = await ModelRuntime.create({
      authPath: join(directory, "auth.json"),
      modelsPath: null,
      refreshOnCreate: false,
    });
    runtime.registerProvider("thinking-test", {
      api: "faux",
      apiKey: "fixture-only",
      baseUrl: "http://127.0.0.1/unused",
      models: [{
        id: "memory",
        name: "Memory",
        reasoning: false,
        input: ["text"],
        contextWindow: 100_000,
        maxTokens: 4_096,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      }],
      streamSimple(_model, context) {
        contexts.push(structuredClone(context));
        const turn = contexts.length;
        const tools = providerTools(context).map((tool) => tool.name);
        const call: { id: string; name: string; arguments: JsonObject } =
          turn === 1 && tools.includes("read_capture_evidence")
            ? { id: "read-1", name: "read_capture_evidence", arguments: { entryId: assistantId } }
            : { id: "submit-1", name: "submit_capture_candidates", arguments: { candidates: [] } };
        const stream = createAssistantMessageEventStream();
        stream.end({
          ...answer(""),
          provider: "thinking-test",
          api: "faux",
          stopReason: "toolUse",
          content: [{ type: "toolCall", ...call }],
        });
        return stream;
      },
    });

    const queue = new DurableQueueStore({ directory, instanceId: "thinking-test" });
    const model = new PiMemoryModel(new ModelRegistry(runtime), {
      provider: "thinking-test",
      id: "memory",
    });
    const capture = new CaptureService({
      queue,
      instanceId: "thinking-test",
      client: {} as ForgetfulClient,
      getMode: () => "observe",
      model,
    });

    // Act: enqueue and run capture through the real model and queue adapters.
    const queued = await capture.enqueue(built.snapshot);
    await capture.checkpoint();
    const completed = await new DurableQueueStore({ directory, instanceId: "thinking-test" })
      .getJob(queued.jobId);

    // Assert: thinking blocks are omitted from history, preserved in pinned originals and reads.
    assert.equal(completed?.status, "complete", completed?.lastError);
    assert.equal(contexts.length, 2);

    const firstDecoded = decodeProviderContext(contexts[0]!);
    assert.equal(firstDecoded.conversation.length, original.conversation!.length);
    const historyWire = JSON.stringify(firstDecoded.conversation);
    assert.doesNotMatch(historyWire, /PRIVATE_MAIN_AGENT_COT|FINAL_COT_ONLY/);
    assert.doesNotMatch(historyWire, /SIG_THINK|SIG_MALFORMED|SIG_TEXT|SIG_TOOL/);
    assert.doesNotMatch(historyWire, /"thinking":null/);
    assert.match(historyWire, /VISIBLE_ASSISTANT_TEXT/);
    assert.match(historyWire, /TOOL_ARG_THINKING/);
    assert.match(historyWire, /PAYLOAD_NESTED_THINKING/);
    assert.match(historyWire, /USER_PAYLOAD_THINKING/);
    assert.match(historyWire, /TOOL_OUTPUT/);

    const readToolResult = contexts[1]!.messages.find((message) => message.role === "toolResult");
    assert.ok(readToolResult, "Expected read_capture_evidence tool result on turn 2");
    const readWire = JSON.stringify(readToolResult);
    assert.match(readWire, /PRIVATE_MAIN_AGENT_COT/);
    assert.match(readWire, /VISIBLE_ASSISTANT_TEXT/);
    assert.doesNotMatch(readWire, /SIG_THINK|SIG_MALFORMED/);

    assert.deepEqual(built.snapshot, original);
    assert.match(JSON.stringify(original.conversation), /PRIVATE_MAIN_AGENT_COT/);
  });

test("capture omits full conversation from merge composition, correction, and link review while supplying cited evidence",
  async (t) => {
    // Arrange: real session with unrelated history, plus merge -> 400 correction -> link review.
    const directory = await mkdtemp(join(tmpdir(), "pi-capture-downstream-"));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const project = { id: 1, name: "Downstream", repo_name: "test/downstream" };
    const session = SessionManager.inMemory(directory);
    for (let i = 0; i < 12; i++) {
      session.appendMessage({
        role: "user",
        timestamp: i + 1,
        content: `UNRELATED_HISTORY_${i}: routine discussion without policy impact.`,
      });
      session.appendMessage(answer(`Acknowledged unrelated item ${i}.`));
    }
    const sourceId = session.appendMessage({
      role: "user",
      timestamp: 100,
      content: "Add SHA pinning for GitHub Actions to our release policy.",
    });
    const docSourceId = session.appendMessage({
      role: "user",
      timestamp: 101,
      content: "Document the SHA-pinning workflow template in release docs.",
    });
    const decisionSourceId = session.appendMessage({
      role: "user",
      timestamp: 102,
      content: "Merge this into the existing release policy rather than creating a second one.",
    });
    const sourceId2 = session.appendMessage({
      role: "user",
      timestamp: 103,
      content: "Staging preview environments expire automatically after 72 hours.",
    });
    session.appendMessage(answer("Updated release policy and noted staging preview expiry."));

    const built = buildCaptureSnapshot({
      session,
      instanceId: "downstream-test",
      mode: "auto",
      scope: "project",
      policy: "Maintain concise knowledge.",
      modelVersion: "downstream-test/memory",
      context: {
        cwd: directory,
        project,
        sessionId: session.getSessionId(),
        branchId: "main",
      },
    });
    assert.equal(built.status, "ready");
    if (built.status !== "ready") return;

    const stored = new Map<number, Record<string, any>>([
      [1, {
        id: 1,
        title: "Release policy",
        content: "Audit dependencies before release.",
        context: "Adopted policy",
        keywords: ["release"],
        tags: ["policy"],
        importance: 8,
        project_ids: [project.id],
        is_obsolete: false,
        linked_memory_ids: [],
        document_ids: [],
        code_artifact_ids: [],
        file_ids: [],
      }],
      [2, {
        id: 2,
        title: "Canary rollback runbook",
        content: "Roll back immediately if error rate exceeds 0.2%.",
        context: "Runbook",
        keywords: ["canary"],
        tags: ["runbook"],
        importance: 7,
        project_ids: [project.id],
        is_obsolete: false,
        linked_memory_ids: [],
        document_ids: [],
        code_artifact_ids: [],
        file_ids: [],
      }],
    ]);
    let postAttempts = 0;
    const client = new ApiForgetfulClient({
      baseUrl: "http://127.0.0.1/api/v1",
      fetchImpl: async (url, init) => {
        const parsed = new URL(String(url));
        const path = parsed.pathname;
        const method = init?.method ?? "GET";
        if (path.endsWith("/.well-known")) {
          return Response.json({
            schema_version: 1,
            limits: { memory: { content: { max_length: 2000 } } },
          });
        }
        if (path.endsWith("/projects") && method === "GET") {
          return Response.json({ projects: [project] });
        }
        if (path.endsWith("/memories/search") && method === "POST") {
          return Response.json({
            primary_memories: [...stored.values()].filter((m) => !m.is_obsolete),
          });
        }
        if (path.endsWith("/memories") && method === "POST") {
          postAttempts++;
          if (postAttempts === 1) {
            return Response.json(
              { detail: [{ loc: ["body", "content"], type: "string_too_long", msg: "String should have at most 2000 characters", ctx: { max_length: 2000 } }] },
              { status: 400 },
            );
          }
          const body = JSON.parse(String(init?.body));
          const nextId = stored.size + 1;
          const created = {
            ...body,
            id: nextId,
            is_obsolete: false,
            linked_memory_ids: [],
            document_ids: [],
            code_artifact_ids: [],
            file_ids: [],
          };
          stored.set(created.id, created);
          return Response.json(created, { status: 201 });
        }
        const graphMatch = path.match(/\/graph\/memory\/(\d+)$/);
        if (graphMatch && method === "GET") {
          return Response.json({
            center_memory_id: Number(graphMatch[1]),
            nodes: [],
            edges: [],
            meta: { truncated: false, has_more: false },
          });
        }
        if (path.endsWith("/documents") && method === "POST") {
          const body = JSON.parse(String(init?.body));
          return Response.json({ ...body, id: 10, project_id: project.id }, { status: 201 });
        }
        const memMatch = path.match(/\/memories\/(\d+)$/);
        if (memMatch && method === "GET") {
          const memory = stored.get(Number(memMatch[1]));
          return memory ? Response.json(memory) : new Response("Not Found", { status: 404 });
        }
        if (memMatch && method === "PUT") {
          const memory = stored.get(Number(memMatch[1]));
          if (!memory) return new Response("Not Found", { status: 404 });
          Object.assign(memory, JSON.parse(String(init?.body)));
          return Response.json(memory);
        }
        if (memMatch && method === "DELETE") {
          const id = Number(memMatch[1]);
          const memory = stored.get(id);
          if (memory) {
            memory.is_obsolete = true;
            memory.superseded_by = 3;
          }
          return Response.json({ success: true, deleted_id: id });
        }
        if ((path.endsWith("/entities") || path.endsWith("/documents") ||
            path.endsWith("/code-artifacts")) && method === "GET") {
          return Response.json({ entities: [], documents: [], code_artifacts: [] });
        }
        throw new Error(`Unexpected Forgetful request: ${method} ${path}`);
      },
    });

    interface ObservedCall {
      tool: string;
      input: Record<string, any>;
      conversation: Array<Record<string, any>>;
      wire: string;
    }
    const observed: ObservedCall[] = [];
    let correctionTurn = 0;

    const runtime = await ModelRuntime.create({
      authPath: join(directory, "auth.json"),
      modelsPath: null,
      refreshOnCreate: false,
    });
    runtime.registerProvider("downstream-test", {
      api: "faux",
      apiKey: "fixture-only",
      baseUrl: "http://127.0.0.1/unused",
      models: [{
        id: "memory",
        name: "Memory",
        reasoning: false,
        input: ["text"],
        contextWindow: 100_000,
        maxTokens: 4_096,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      }],
      streamSimple(_model, context) {
        const tool = providerTools(context)[0]!.name;
        const decoded = decodeProviderContext(context);
        observed.push({
          tool,
          input: decoded.input,
          conversation: decoded.conversation,
          wire: JSON.stringify(context.messages),
        });
        let call: { id: string; name: string; arguments: Record<string, any> };
        if (tool === "submit_capture_candidates") {
          call = {
            id: "c-1",
            name: tool,
            arguments: {
              candidates: [{
                id: "claim-1",
                title: "SHA pinning for GitHub Actions",
                content: "Pin GitHub Actions to full 40-char commit SHAs.",
                context: "Release policy addition",
                keywords: ["release", "sha"],
                tags: ["policy"],
                sourceEntryIds: [sourceId],
                evidenceType: "userDecision",
                documents: [{
                  key: "sha-doc",
                  input: {
                    title: "SHA pinning workflow template",
                    description: "Reference workflow snippet",
                    content: "Pin every GitHub Actions uses line to a 40-char commit SHA.",
                    document_type: "text",
                    tags: ["release"],
                  },
                  sourceEntryIds: [docSourceId],
                }],
              }, {
                id: "claim-2",
                title: "Staging preview expiry",
                content: "Staging preview environments expire automatically after 72 hours.",
                context: "Operational fact",
                keywords: ["staging", "preview"],
                tags: ["ops"],
                sourceEntryIds: [sourceId2],
                evidenceType: "userDecision",
              }],
            },
          };
        } else if (tool === "submit_capture_decisions") {
          call = {
            id: "c-2",
            name: tool,
            arguments: {
              decisions: [{
                candidateId: "claim-1",
                action: "merge",
                conflictingMemoryIds: [1],
                reason: "Add SHA pinning to release policy.",
                sourceEntryIds: [decisionSourceId],
              }, {
                candidateId: "claim-2",
                action: "create",
                reason: "Independent operational fact.",
              }],
            },
          };
        } else if (tool === "submit_capture_merge") {
          call = {
            id: "c-3",
            name: tool,
            arguments: {
              title: "Release policy",
              content: "Audit dependencies before release and pin GitHub Actions to full 40-char commit SHAs.",
              context: "Adopted release policy",
              keywords: ["release", "sha"],
              tags: ["policy"],
              importance: 8,
            },
          };
        } else if (tool === "submit_capture_correction") {
          correctionTurn++;
          if (correctionTurn === 1) {
            call = {
              id: "c-4a",
              name: "report_capture_execution_failure",
              arguments: {},
            };
          } else {
            call = {
              id: "c-4b",
              name: "submit_capture_correction",
              arguments: {
                candidate: {
                  id: "claim-1",
                  title: "Release policy",
                  content: "Audit dependencies before release; pin GitHub Actions to 40-char SHAs.",
                  context: "Adopted release policy",
                  keywords: ["release", "sha"],
                  tags: ["policy"],
                  importance: 8,
                  sourceEntryIds: [sourceId],
                  evidenceType: "userDecision",
                },
              },
            };
          }
        } else if (tool === "submit_capture_links") {
          call = {
            id: "c-5",
            name: tool,
            arguments: {
              reviews: decoded.input.candidates.map((item: any) => ({
                candidateId: item.candidateId,
                decisions: item.memories.map((memory: any) => ({
                  memoryId: memory.id,
                  action: "ignore",
                  reason: "Separate operational topic.",
                })),
              })),
            },
          };
        } else {
          throw new Error(`Unexpected submission tool: ${tool}`);
        }
        const stream = createAssistantMessageEventStream();
        stream.end({
          ...answer(""),
          provider: "downstream-test",
          api: "faux",
          stopReason: "toolUse",
          content: [{ type: "toolCall", ...call }],
        });
        return stream;
      },
    });

    const queue = new DurableQueueStore({ directory, instanceId: "downstream-test" });
    const model = new PiMemoryModel(new ModelRegistry(runtime), {
      provider: "downstream-test",
      id: "memory",
    });
    const capture = new CaptureService({
      queue,
      client,
      model,
      instanceId: "downstream-test",
    });

    // Act: run full capture pipeline including merge, 400 correction, and link review.
    const queued = await capture.enqueue(built.snapshot);
    assert.ok(queued.jobId);
    let job = await queue.getJob(queued.jobId);
    for (let pass = 0; pass < 8 && job?.status === "pending"; pass++) {
      await capture.checkpoint();
      job = await queue.getJob(queued.jobId);
    }

    // Assert: extract & decide keep full conversation; merge, correction & links omit it.
    assert.equal(job?.status, "complete", job?.lastError);
    assert.deepEqual(
      observed.map((entry) => entry.tool),
      [
        "submit_capture_candidates",
        "submit_capture_decisions",
        "submit_capture_merge",
        "submit_capture_correction",
        "submit_capture_correction",
        "submit_capture_links",
      ],
    );

    const extract = observed[0]!;
    const decide = observed[1]!;
    assert.ok(extract.conversation.length > 20);
    assert.match(extract.wire, /UNRELATED_HISTORY_0/);
    assert.ok(decide.conversation.length > 20);
    assert.match(decide.wire, /UNRELATED_HISTORY_0/);

    for (const downstream of observed.slice(2)) {
      assert.equal(
        downstream.conversation.length,
        0,
        `${downstream.tool} must not receive raw conversation history`,
      );
      assert.doesNotMatch(
        downstream.wire,
        /UNRELATED_HISTORY_0/,
        `${downstream.tool} must not carry unrelated session history`,
      );
      assert.equal(
        "conversationCoverage" in downstream.input,
        false,
        `${downstream.tool} should not claim full conversationCoverage without conversation`,
      );
    }

    const merge = observed[2]!;
    const expectedClaim1Evidence = [sourceId, docSourceId, decisionSourceId].sort();
    assert.deepEqual(
      merge.input.evidenceEntries.map((entry: any) => entry.id).sort(),
      expectedClaim1Evidence,
      "composeMerge must receive candidate, resource, and decision cited evidence without sibling leakage",
    );
    assert.equal("eligibleEvidence" in merge.input, false);

    const correction = observed[3]!;
    assert.deepEqual(
      correction.input.evidenceEntries.map((entry: any) => entry.id).sort(),
      expectedClaim1Evidence,
      "reviewExecutionFailure must receive candidate, resource, and decision cited evidence",
    );
    assert.deepEqual(
      correction.input.eligibleEvidence.map((entry: any) => entry.id).sort(),
      expectedClaim1Evidence,
    );
    assert.ok(correction.input.outcome.candidate, "first-correction merge->create needs outcome.candidate");
    assert.match(String(correction.input.outcome.executionFailure), /HTTP 400/);
    assert.equal(correction.input.outcome.creation?.status, "rejected");
    assert.equal(correction.input.outcome.creation?.input, undefined);
    assert.equal(correction.input.outcome.correctionCycle?.failureKind, "correctable");
    assert.equal(correction.input.outcome.correctionCycle?.failure, undefined);
    assert.deepEqual(
      correction.input.outcome.mergePlan?.memories.map((m: any) => m.id),
      [1],
    );
    assert.equal(correction.input.outcome.mergePlan?.candidate, undefined);
    assert.deepEqual(
      correction.input.outcome.overlaps.map((m: any) => m.id),
      [2],
      "unselected overlap alternatives remain visible while selected mergePlan targets are not duplicated",
    );

    const links = observed[5]!;
    assert.deepEqual(
      links.input.evidenceEntries.map((entry: any) => entry.id),
      [sourceId2],
      "planLinkReviews must receive only the reviewed candidate's cited evidence",
    );
    assert.equal("eligibleEvidence" in links.input, false);
  });

test("capture delivers only cited image records to downstream link review without unrelated history",
  async (t) => {
    // Arrange: unrelated text history plus one cited user image message.
    const directory = await mkdtemp(join(tmpdir(), "pi-capture-downstream-image-"));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const project = { id: 1, name: "Visual", repo_name: "test/visual" };
    const session = SessionManager.inMemory(directory);
    session.appendMessage({
      role: "user",
      timestamp: 1,
      content: "UNRELATED_EARLY_TEXT_ENTRY",
    });
    session.appendMessage(answer("Acknowledged."));
    const imageEntryId = session.appendMessage({
      role: "user",
      timestamp: 2,
      content: [{
        type: "image",
        data: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==",
        mimeType: "image/png",
      }],
    });
    session.appendMessage(answer("Captured diagram."));

    const built = buildCaptureSnapshot({
      session,
      instanceId: "visual-test",
      mode: "auto",
      scope: "project",
      policy: "",
      modelVersion: "visual-test/vision",
      context: {
        cwd: directory,
        project,
        sessionId: session.getSessionId(),
        branchId: "main",
      },
    });
    assert.equal(built.status, "ready");
    if (built.status !== "ready") return;
    // Compact the prefix containing the image so downstream must recover it from sourceConversation.
    const compactedSnapshot = compactCaptureSnapshot(built.snapshot, {
      summarizedThroughEntryId: imageEntryId,
      summary: "Summarized earlier discussion including a diagram screenshot.",
      retainedConversation: built.snapshot.conversation!.slice(3),
    });

    const stored = new Map<number, Record<string, any>>([[1, {
      id: 1,
      title: "Architecture diagram notes",
      content: "Previous diagram note.",
      context: "Architecture",
      keywords: ["diagram"],
      tags: [],
      importance: 7,
      project_ids: [project.id],
      is_obsolete: false,
      linked_memory_ids: [],
    }]]);
    const client = new ApiForgetfulClient({
      baseUrl: "http://127.0.0.1/api/v1",
      fetchImpl: async (url, init) => {
        const path = new URL(String(url)).pathname;
        const method = init?.method ?? "GET";
        if (path.endsWith("/.well-known")) return Response.json({ schema_version: 1, limits: {} });
        if (path.endsWith("/projects") && method === "GET") return Response.json({ projects: [project] });
        if (path.endsWith("/memories/search") && method === "POST") {
          return Response.json({ primary_memories: [...stored.values()] });
        }
        if (path.endsWith("/memories") && method === "POST") {
          const created = { ...JSON.parse(String(init?.body)), id: 2, is_obsolete: false, linked_memory_ids: [] };
          stored.set(2, created);
          return Response.json(created, { status: 201 });
        }
        const memMatch = path.match(/\/memories\/(\d+)$/);
        if (memMatch && method === "GET") return Response.json(stored.get(Number(memMatch[1])));
        if ((path.endsWith("/entities") || path.endsWith("/documents") ||
            path.endsWith("/code-artifacts")) && method === "GET") {
          return Response.json({ entities: [], documents: [], code_artifacts: [] });
        }
        throw new Error(`Unexpected Forgetful request: ${method} ${path}`);
      },
    });

    let linkContext: Context | undefined;
    const runtime = await ModelRuntime.create({
      authPath: join(directory, "auth.json"),
      modelsPath: null,
      refreshOnCreate: false,
    });
    runtime.registerProvider("visual-test", {
      api: "faux",
      apiKey: "fixture-only",
      baseUrl: "http://127.0.0.1/unused",
      models: [{
        id: "vision",
        name: "Vision",
        reasoning: false,
        input: ["text", "image"],
        contextWindow: 100_000,
        maxTokens: 4_096,
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
      }],
      streamSimple(_model, context) {
        const tool = providerTools(context)[0]!.name;
        if (tool === "submit_capture_links") linkContext = structuredClone(context);
        const args: JsonObject = tool === "submit_capture_candidates"
          ? {
              candidates: [{
                id: "img-claim",
                title: "Topology diagram",
                content: "Gateway routes directly to worker pool.",
                context: "Diagram screenshot",
                keywords: ["topology"],
                tags: [],
                sourceEntryIds: [imageEntryId],
                evidenceType: "userDecision",
              }],
            }
          : tool === "submit_capture_decision"
            ? { action: "create", reason: "New diagram fact." }
            : { reviews: [{ candidateId: "img-claim", decisions: [{ memoryId: 1, action: "ignore", reason: "Distinct." }] }] };
        const stream = createAssistantMessageEventStream();
        stream.end({
          ...answer(""),
          provider: "visual-test",
          api: "faux",
          stopReason: "toolUse",
          content: [{ type: "toolCall", id: `call-${tool}`, name: tool, arguments: args }],
        });
        return stream;
      },
    });

    const queue = new DurableQueueStore({ directory, instanceId: "visual-test" });
    const model = new PiMemoryModel(new ModelRegistry(runtime), {
      provider: "visual-test",
      id: "vision",
    });
    const capture = new CaptureService({ queue, client, model, instanceId: "visual-test" });

    // Act.
    const queued = await capture.enqueue(compactedSnapshot);
    let job = await queue.getJob(queued.jobId);
    for (let pass = 0; pass < 4 && job?.status === "pending"; pass++) {
      await capture.checkpoint();
      job = await queue.getJob(queued.jobId);
    }

    // Assert: job completes, link review recovers the cited image from sourceConversation, and omits unrelated history.
    assert.equal(job?.status, "complete", job?.lastError);
    assert.ok(linkContext, "Expected link review call");
    const historyMessages = linkContext.messages.filter((message) =>
      message.role === "user" && JSON.stringify(message.content).includes("Historical record "));
    assert.equal(historyMessages.length, 1);
    assert.match(JSON.stringify(historyMessages[0]), new RegExp(imageEntryId));
    assert.doesNotMatch(JSON.stringify(linkContext.messages), /UNRELATED_EARLY_TEXT_ENTRY/);
    const hasNativeImage = historyMessages.some((message) =>
      Array.isArray(message.content) && message.content.some((part) => part.type === "image"));
    assert.ok(hasNativeImage, "Expected native image block for cited image entry");
  });

test("capture work metadata reports newEvidenceIds strictly after processedThroughEntryId",
  async (t) => {
    const directory = await mkdtemp(join(tmpdir(), "pi-capture-new-ids-"));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const session = SessionManager.inMemory(directory);
    const firstUser = session.appendMessage({ role: "user", timestamp: 1, content: "Turn 1." });
    const firstAssistant = session.appendMessage(answer("Reply 1."));

    const firstSnap = buildCaptureSnapshot({
      session,
      context: { cwd: directory, repoName: "org/repo", sessionId: session.getSessionId(),
        branchId: "main", project: { id: 1, name: "Repo", repo_name: "org/repo" } },
      instanceId: "new-ids-test", mode: "observe", scope: "project", policy: "",
      modelVersion: "test",
    });
    assert.equal(firstSnap.status, "ready");

    const secondUser = session.appendMessage({ role: "user", timestamp: 2, content: "Turn 2." });
    session.appendMessage(answer("Reply 2."));
    const secondSnap = buildCaptureSnapshot({
      session,
      context: { cwd: directory, repoName: "org/repo", sessionId: session.getSessionId(),
        branchId: "main", project: { id: 1, name: "Repo", repo_name: "org/repo" } },
      instanceId: "new-ids-test", mode: "observe", scope: "project", policy: "",
      modelVersion: "test", afterEntryId: firstAssistant,
    });
    assert.equal(secondSnap.status, "ready");
    const reused = reuseCaptureHistory(secondSnap.snapshot, {
      throughEntryId: firstAssistant,
      text: "Summary of turn 1.",
    });

    const inputs: Array<Record<string, unknown>> = [];
    const queue = new DurableQueueStore({ directory, instanceId: "new-ids-test" });
    const capture = new CaptureService({
      queue, client: {} as ForgetfulClient, instanceId: "new-ids-test", getMode: () => "observe",
      model: {
        async complete(request) {
          inputs.push(request.input as Record<string, unknown>);
          return { candidates: [] };
        },
      },
    });

    await capture.enqueue(firstSnap.snapshot);
    await capture.enqueue(secondSnap.snapshot);
    await capture.enqueue({
      ...reused,
      id: `${reused.id}-reused`,
      context: { ...reused.context, branchId: "main-reused" },
    });
    await capture.checkpoint();

    assert.equal(inputs.length, 3);
    // First turn has no processedThroughEntryId -> newEvidenceIds is omitted.
    assert.equal("newEvidenceIds" in inputs[0]!, false);
    assert.deepEqual(
      (inputs[0]!.eligibleEvidence as Array<{ id: string }>).map((e) => e.id),
      [firstUser],
    );
    // Multi-turn snapshot keeps earlier eligibleEvidence while isolating newEvidenceIds.
    assert.deepEqual(
      (inputs[1]!.eligibleEvidence as Array<{ id: string }>).map((e) => e.id),
      [firstUser, secondUser],
    );
    assert.deepEqual(inputs[1]!.newEvidenceIds, [secondUser]);
    // History reuse collapsing up to processedThroughEntryId still reports remaining eligible IDs.
    assert.deepEqual(inputs[2]!.newEvidenceIds, [secondUser]);
  });
