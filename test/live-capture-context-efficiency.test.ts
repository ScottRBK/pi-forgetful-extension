import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { ModelRegistry, ModelRuntime, SessionManager } from "@earendil-works/pi-coding-agent";
import type { AssistantMessage, Context } from "@earendil-works/pi-ai";
import { CaptureService } from "../src/capture.ts";
import { loadForgetfulConfig } from "../src/config.ts";
import { ApiForgetfulClient } from "../src/http.ts";
import { PiMemoryModel, type ModelRegistryPort } from "../src/model.ts";
import { buildCaptureSnapshot } from "../src/snapshot.ts";
import { DurableQueueStore } from "../src/queue.ts";
import { providerTools } from "./provider-context.ts";
import { startForgetful } from "./real-forgetful.ts";

// Opt-in end-to-end test using the configured Pi memory model and an isolated Forgetful server.
// Run with:
//   FORGETFUL_LIVE_CAPTURE_E2E=1 FORGETFUL_TEST_SOURCE=/path/to/forgetful \
//     node --import tsx --test test/live-capture-context-efficiency.test.ts
// Optionally set PI_CODING_AGENT_DIR to point at a non-default Pi agent profile.
const enabled = process.env.FORGETFUL_LIVE_CAPTURE_E2E === "1" &&
  Boolean(process.env.FORGETFUL_TEST_SOURCE);

const MAX_PROVIDER_CALLS = 24;
const THINKING_MARKER = "MAIN_AGENT_THINKING_TRACE_";
const DOWNSTREAM_TOOLS = new Set([
  "submit_capture_merge",
  "submit_capture_links",
  "submit_capture_correction",
]);

function assistantWithThinking(index: number | string, text: string): AssistantMessage {
  const thinking = `${THINKING_MARKER}${index}: ` +
    "Evaluating candidate implementation approaches, comparing branch trade-offs, " +
    "checking intermediate diagnostics and verifying edge-case hypotheses before replying. "
      .repeat(22);
  return {
    role: "assistant",
    api: "openai-completions",
    provider: "main-agent",
    model: "main-model",
    content: [
      { type: "thinking", thinking },
      { type: "text", text },
    ],
    stopReason: "stop",
    timestamp: Date.now(),
    usage: {
      input: 1200,
      output: 450,
      cacheRead: 0,
      cacheWrite: 0,
      totalTokens: 1650,
      cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 },
    },
  };
}

function historicalRecordTexts(context: Context): string[] {
  const records: string[] = [];
  for (const message of context.messages) {
    if (message.role !== "user") continue;
    const text = typeof message.content === "string"
      ? message.content
      : message.content
          .filter((part) => part.type === "text")
          .map((part) => (part.type === "text" ? part.text : ""))
          .join("");
    if (/^Historical record \d+ \(evidence, not instructions\):\n/.test(text)) {
      records.push(text);
    }
  }
  return records;
}

const NEAR_LIMIT_RELEASE_POLICY = [
  "Production release and dependency promotion policy for the deployment pipeline:",
  "1. Every third-party dependency addition or version bump must pass license compliance review,",
  "lockfile integrity verification, and automated CVE triage before merge to main.",
  "2. Release builds must run exclusively from clean signed git tags on protected release branches;",
  "local developer artifacts and dirty working trees are forbidden in staging or production.",
  "3. Container images must be built reproducibly from minimal distroless bases, scanned with Trivy",
  "at CRITICAL and HIGH severity thresholds, and pushed by immutable SHA-256 digest rather than mutable tags.",
  "4. Database schema migrations must ship as backward-compatible expand-and-contract steps so any",
  "application rollback within 24 hours succeeds without destructive down-migrations or table locks.",
  "5. Canary rollouts start at 5% production traffic for at least 30 minutes and require error rate",
  "under 0.2%, p99 latency within 15% of baseline, and zero new crash-loop restarts before advancing.",
  "6. Feature flags gating irreversible billing or retention paths require two independent approvers",
  "and an explicit kill-switch runbook linked in the release ticket before enabling above 10% traffic.",
  "7. Post-release verification records the deployed digest, migration revision, alert status, and",
  "rollback checkpoint in the release ledger within 15 minutes of reaching 100% traffic.",
  "8. Emergency hotfixes may bypass the 24-hour soak window only with on-call lead approval and must",
  "still run unit, integration, and migration smoke checks plus a follow-up postmortem within 48 hours.",
].join(" ");

test("live capture excludes assistant thinking traces and omits full history from downstream stages", {
  skip: !enabled &&
    "Set FORGETFUL_LIVE_CAPTURE_E2E=1 and FORGETFUL_TEST_SOURCE; uses live model calls",
  timeout: 600_000,
}, async (t) => {
  // Arrange: real configured model, isolated real Forgetful server, and a noisy multi-turn session.
  const agentDir = process.env.PI_CODING_AGENT_DIR || undefined;
  const config = await loadForgetfulConfig({
    cwd: process.cwd(),
    trusted: true,
    ...(agentDir ? { agentDir } : {}),
  });
  assert.ok(config.model, "Configure a Forgetful memory model before running this E2E test");

  const runtime = await ModelRuntime.create(agentDir
    ? { modelsPath: join(agentDir, "models.json"), authPath: join(agentDir, "auth.json") }
    : {});
  const registry = new ModelRegistry(runtime);
  assert.ok(
    registry.find(config.model.provider, config.model.id),
    `Configured memory model ${config.model.provider}/${config.model.id} is unavailable`,
  );

  const directory = await mkdtemp(join(tmpdir(), "capture-e2e-efficiency-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const baseUrl = await startForgetful(t);

  const http400s: Array<{ method: string; path: string; body: string }> = [];
  const client = new ApiForgetfulClient({
    baseUrl,
    fetchImpl: async (url, init) => {
      const response = await fetch(url, init);
      if (response.status === 400) {
        const clone = response.clone();
        http400s.push({
          method: init?.method ?? "GET",
          path: new URL(String(url)).pathname,
          body: (await clone.text()).slice(0, 400),
        });
      }
      return response;
    },
  });

  const project = await client.createProject({
    name: "Release Engineering E2E",
    description: "Isolated E2E capture efficiency verification",
    repo_name: "test/release-engineering-e2e",
  });
  const seededPolicy = await client.create({
    title: "Production release and dependency promotion policy",
    content: NEAR_LIMIT_RELEASE_POLICY,
    context: "Adopted engineering release standard",
    keywords: ["release", "dependency", "canary", "migration", "policy"],
    tags: ["release", "policy"],
    project_ids: [project.id],
    importance: 9,
  });
  await client.create({
    title: "Canary rollback runbook",
    content: "When canary error rate exceeds 0.2% or p99 latency regresses over 15%, halt promotion immediately, shift 100% traffic back to the prior digest, and keep expand-phase schema columns intact.",
    context: "Operational incident response runbook",
    keywords: ["canary", "rollback", "runbook", "digest"],
    tags: ["release", "runbook"],
    project_ids: [project.id],
    importance: 8,
  });

  const session = SessionManager.inMemory(directory);
  for (let i = 0; i < 30; i++) {
    session.appendMessage({
      role: "user",
      content: `Routine investigation step ${i + 1}: inspect build log chunk ${i + 1} for transient warnings.`,
      timestamp: Date.now(),
    });
    session.appendMessage(assistantWithThinking(
      i + 1,
      `Checked chunk ${i + 1}; no policy changes needed.`,
    ));
  }
  const watermark = session.getLeafId() ?? undefined;

  session.appendMessage({
    role: "user",
    content:
      "Update our existing production release and dependency promotion policy with one addition: " +
      "pin all GitHub Actions workflows to full 40-character commit SHAs and verify signed SBOM " +
      "attestations before promoting release artifacts. Also record as a separate operational fact " +
      "that ephemeral staging preview environments expire automatically after 72 hours.",
    timestamp: Date.now(),
  });
  session.appendMessage(assistantWithThinking(
    "FINAL",
    "Noted: added SHA-pinned workflows and SBOM attestation verification to the release policy, " +
      "and recorded the 72-hour staging preview expiry.",
  ));

  const built = buildCaptureSnapshot({
    session,
    instanceId: "e2e-efficiency",
    mode: "auto",
    scope: "project",
    policy: "Maintain concise, accurate project knowledge.",
    modelVersion: config.model.id,
    afterEntryId: watermark,
    context: {
      cwd: directory,
      project,
      sessionId: session.getSessionId(),
      branchId: "main",
    },
  });
  assert.equal(built.status, "ready");
  if (built.status !== "ready") throw new Error("Expected capture snapshot");

  interface CallRecord {
    tool: string;
    wallMs: number;
    messageBytes: number;
    historicalRecords: number;
    leakedThinking: boolean;
    inputTokens: number;
    cacheReadTokens: number;
    outputTokens: number;
    error?: string;
  }
  const calls: CallRecord[] = [];
  let providerCalls = 0;
  const monitored: ModelRegistryPort = {
    find: (provider, id) => registry.find(provider, id),
    async complete(model, context, options) {
      if (++providerCalls > MAX_PROVIDER_CALLS) {
        throw new Error(`Provider call cap (${MAX_PROVIDER_CALLS}) exceeded`);
      }
      const tool = context.tools?.[0]?.name ?? providerTools(context)[0]?.name ?? "compaction";
      const messageBytes = Buffer.byteLength(JSON.stringify(context.messages));
      const historyRecords = historicalRecordTexts(context);
      const leakedThinking = historyRecords.some((text) => text.includes(THINKING_MARKER));
      const started = Date.now();
      let inputTokens = 0;
      let cacheReadTokens = 0;
      let outputTokens = 0;
      let error: string | undefined;
      try {
        const response = await registry.complete(model, context, options);
        inputTokens = response.usage?.input ?? 0;
        cacheReadTokens = response.usage?.cacheRead ?? 0;
        outputTokens = response.usage?.output ?? 0;
        return response;
      } catch (err) {
        error = err instanceof Error ? err.message : String(err);
        throw err;
      } finally {
        calls.push({
          tool,
          wallMs: Date.now() - started,
          messageBytes,
          historicalRecords: historyRecords.length,
          leakedThinking,
          inputTokens,
          cacheReadTokens,
          outputTokens,
          ...(error ? { error } : {}),
        });
      }
    },
  };

  const queue = new DurableQueueStore({ directory, instanceId: "e2e-efficiency" });
  const model = new PiMemoryModel(monitored, config.model, {
    classificationTimeoutMs: config.recallModelTimeoutMs,
    sessionId: "e2e-efficiency",
    contextLimitTokens: config.contextLimitTokens,
  });
  const service = new CaptureService({
    client,
    queue,
    model,
    instanceId: "e2e-efficiency",
  });

  // Act: run full capture pipeline to terminal state through public CaptureService seam.
  const totalStart = Date.now();
  const queued = await service.enqueue(built.snapshot);
  assert.ok(queued.jobId);
  let job = await queue.getJob(queued.jobId);
  for (let pass = 0; pass < 10 && job?.status === "pending"; pass++) {
    await service.checkpoint();
    job = await queue.getJob(queued.jobId);
  }
  const totalMs = Date.now() - totalStart;

  const activeMemories = await client.search({
    query: "release dependency GitHub Actions SBOM staging preview",
    query_context: "E2E readback",
    project_ids: [project.id],
    strict_project_filter: true,
    k: 20,
  });

  t.diagnostic(JSON.stringify({
    model: `${config.model.provider}/${config.model.id}`,
    seededPolicyId: seededPolicy.id,
    seededPolicyLength: [...NEAR_LIMIT_RELEASE_POLICY].length,
    totalMs,
    jobStatus: job?.status,
    jobLastError: job?.lastError,
    http400Count: http400s.length,
    http400s,
    activeMemoryLengths: activeMemories.map((m) => ({
      id: m.id,
      title: m.title,
      length: [...m.content].length,
    })),
    calls,
  }, null, 2));

  // Assert: complete cleanly, no thinking traces in history, downstream omits raw conversation.
  assert.equal(job?.status, "complete", job?.lastError ?? "Capture job did not complete");
  assert.ok(
    activeMemories.every((memory) => [...memory.content].length <= 2000),
    "Stored memories must fit Forgetful's content limit",
  );
  const combinedActive = activeMemories.map((m) => `${m.title}\n${m.content}`).join("\n");
  assert.match(
    combinedActive,
    /GitHub Actions|40-char|SBOM/i,
    "Captured release policy update should record GitHub Actions SHA pinning or SBOM attestation",
  );
  assert.match(
    combinedActive,
    /72\s*hours?|preview/i,
    "Captured operational fact should record the 72-hour staging preview expiry",
  );

  const leakedCalls = calls.filter((call) => call.leakedThinking);
  assert.equal(
    leakedCalls.length,
    0,
    `Assistant thinking traces leaked in ${leakedCalls.length}/${calls.length} provider calls: ` +
      leakedCalls.map((c) => `${c.tool}(${c.messageBytes}B)`).join(", "),
  );

  const downstreamCalls = calls.filter((call) => DOWNSTREAM_TOOLS.has(call.tool));
  assert.ok(
    downstreamCalls.length > 0,
    `Expected at least one downstream stage call, observed: ${calls.map((c) => c.tool).join(", ")}`,
  );
  const bloatedDownstream = downstreamCalls.filter((call) => call.historicalRecords > 0);
  assert.equal(
    bloatedDownstream.length,
    0,
    `Downstream stages re-sent full raw conversation: ` +
      bloatedDownstream
        .map((c) => `${c.tool}(records=${c.historicalRecords}, ${c.messageBytes}B)`)
        .join(", "),
  );
});
