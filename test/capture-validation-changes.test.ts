import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { Value } from "typebox/value";
import { CaptureService } from "../src/capture.ts";
import type {
  CaptureSnapshot, ForgetfulClient, Memory, MemoryInput, ModelRequest,
} from "../src/contracts.ts";
import { DurableQueueStore } from "../src/queue.ts";
import { ForgetfulHttpError, ApiForgetfulClient } from "../src/http.ts";
import { realOptions, startForgetful } from "./real-forgetful.ts";

const identity = { instanceId: "validation-capture" };
const fact = { id: "fact", title: "Storage", content: "Use SQLite.", context: "Implementation",
  keywords: [], tags: [], sourceEntryIds: ["user"], evidenceType: "userDecision" };
function snapshot(project = { id: 7, name: "Example" }): CaptureSnapshot {
  return { id: "validation", ...identity, mode: "auto", scope: "global", policy: "",
    modelVersion: "test", createdAt: new Date().toISOString(), finalEntryId: "answer",
    context: { cwd: "/repo", sessionId: "session", branchId: "branch", project }, entries: [
      { id: "user", role: "user", text: "Use SQLite." },
      { id: "failed-tool", role: "toolResult", toolName: "read", isError: true, text: "Failure" },
      { id: "answer", role: "assistant", text: "Noted." },
    ] };
}
async function fixture(t: TestContext) {
  const directory = await mkdtemp(join(tmpdir(), "capture-validation-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const queue = new DurableQueueStore({ directory, ...identity });
  const saved = new Map<number, Memory>();
  const inputs: MemoryInput[] = [];
  const client = {
    async listProjects() { return [{ id: 7, name: "Example" }, { id: 9, name: "Other" }]; },
    async search() { return []; },
    async get(id: number) {
      if (!saved.has(id)) throw new ForgetfulHttpError("Not Found", 404, "Not Found");
      return saved.get(id)!;
    },
    async create(input: MemoryInput) {
      inputs.push(input);
      const id = 100 + inputs.length;
      saved.set(id, { ...input, id } as Memory);
      return { id, autoLinkedMemoryIds: [] };
    },
    async supersede(id: number, replacementId: number) {
      const old = saved.get(id)!;
      saved.set(id, { ...old, is_obsolete: true, superseded_by: replacementId });
    },
  } as unknown as ForgetfulClient;
  return { directory, queue, client, inputs, saved };
}
async function answer(request: ModelRequest, value: unknown) {
  const report = request.readTools?.find(tool => tool.name === "report_capture_execution_failure");
  if (report) await report.execute({}, new AbortController().signal);
  assert.ok(Value.Check(request.submission!.parameters as any, value),
    "private schema rejected payload");
  request.submission!.validate(value);
  return value;
}

test("capture forwards server-owned fields unchanged and retains only eligible evidence checks",
  async (t) => {
    // Arrange: even malformed server fields reach the external service unchanged.
    const { queue, client, inputs } = await fixture(t);
    const proposed = { ...fact, title: " ",
      content: "x".repeat(2001) + " password=stored-secret", context: "",
      keywords: "server validates", tags: Array(11).fill(""), importance: "8",
      sourceFiles: Array(21).fill(""), sourceRepo: "", sourceUrl: "", encodingVersion: "release",
      sourceEntryIds: ["failed-tool"], evidenceType: "userDecision" };
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        return answer(request, request.purpose === "capture"
          ? { candidates: [proposed] } : { action: "create" });
      },
    } });
    // Act.
    const queued = await capture.enqueue(snapshot());
    await capture.checkpoint();
    // Assert: no role, field, whitespace, list, provenance, or sensitive-data rewrite.
    assert.equal((await queue.getJob(queued.jobId))?.status, "complete",
      (await queue.getJob(queued.jobId))?.lastError);
    assert.equal(inputs.length, 1);
    assert.deepEqual(inputs[0], { title: " ", content: proposed.content, context: "",
      keywords: "server validates", tags: proposed.tags, importance: "8", project_ids: [7],
      source_files: proposed.sourceFiles, source_repo: "", source_url: "",
      encoding_version: "release" });
  });

test("uncapped candidate submissions receive deterministic keys without losing duplicates",
  async (t) => {
    // Arrange: missing and duplicate candidate IDs are local bookkeeping, not rejected claims.
    const { queue, client, inputs } = await fixture(t);
    const proposed = [{ ...fact, id: undefined }, { ...fact, id: "same" },
      { ...fact, id: "same" }, { ...fact, id: "candidate-1" }];
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        return answer(request, request.purpose === "capture"
          ? { candidates: proposed } : { action: "create" });
      },
    } });
    // Act: retries grant a new four-task allowance while preserving completed writes.
    const queued = await capture.enqueue(snapshot());
    await capture.checkpoint();
    await capture.checkpoint();
    // Assert.
    assert.equal((await queue.getJob(queued.jobId))?.status, "complete",
      (await queue.getJob(queued.jobId))?.lastError);
    assert.equal(inputs.length, 4);
  });

test("capture can choose an existing project without an override rationale", async (t) => {
  // Arrange.
  const { queue, client, inputs } = await fixture(t);
  const capture = new CaptureService({ ...identity, queue, client, model: {
    async complete(request) {
      return answer(request, request.purpose === "capture"
        ? { candidates: [{ ...fact, destinationProjectName: "Other" }] } : { action: "create" });
    },
  } });
  // Act.
  const queued = await capture.enqueue(snapshot());
  await capture.checkpoint();
  // Assert.
  assert.equal((await queue.getJob(queued.jobId))?.status, "complete",
      (await queue.getJob(queued.jobId))?.lastError);
  assert.deepEqual(inputs[0]?.project_ids, [9]);
});

test("unknown capture project exhausts correction without fallback or auto-create", async (t) => {
  // Arrange: the model keeps selecting a nonexistent destination despite existing projects.
  const { queue, client, inputs } = await fixture(t);
  const proposed = { ...fact, destinationProjectName: "Missing" };
  const capture = new CaptureService({ ...identity, queue, client, model: {
    async complete(request) {
      return answer(request, request.purpose === "capture"
        ? { candidates: [proposed] } : { candidate: proposed });
    },
  } });
  // Act.
  await capture.enqueue(snapshot());
  const result = await capture.checkpoint();
  // Assert: failed selection is visible after its bounded cycle; no silent destination choice.
  assert.equal(inputs.length, 0);
  assert.match(result.errors[0]!, /No existing capture project matches selection/);
});

test("retry resets four charged tasks while preparation yields preserve the current allowance",
  async (t) => {
    // Arrange: persist a spent first attempt, then restart the queue.
    const { directory, queue } = await fixture(t);
    const queued = await queue.enqueue(snapshot());
    await queue.claimNext(identity);
    await queue.checkpoint(queued.jobId, { callCount: 4, status: "pending" });
    let restarted = new DurableQueueStore({ directory, ...identity });
    // Act: retry and then yield preparation within that same attempt.
    const retry = await restarted.claimNext(identity);
    assert.equal(retry?.callCount, 0);
    await restarted.checkpoint(queued.jobId, { callCount: 2 });
    await restarted.releaseProgress(queued.jobId);
    restarted = new DurableQueueStore({ directory, ...identity });
    const resumed = await restarted.claimNext(identity);
    // Assert: yielding never grants another allowance or spends another failed attempt.
    assert.equal(resumed?.callCount, 2);
    assert.equal(resumed?.attempts, 2);
  });

test("definitely rejected memory fields are corrected from raw server errors after restart",
  realOptions, async (t) => {
    // Arrange: a real isolated REST service rejects a 201-character title.
    const baseUrl = await startForgetful(t);
    const client = new ApiForgetfulClient({ baseUrl });
    const project = await client.createProject({ name: "Validation", description: "Test",
      repo_name: "test/capture-validation" });
    const { directory, queue } = await fixture(t);
    const rejected = { ...fact, title: "x".repeat(201) };
    let failure: any;
    const model = { async complete(request: ModelRequest) {
      if (request.purpose === "capture") return answer(request, { candidates: [rejected] });
      if (request.submission!.name === "submit_capture_decision")
        return answer(request, { action: "create" });
      if (request.submission!.name === "submit_capture_correction") {
        failure = request.input;
        return answer(request, { candidate: fact });
      }
      return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
        candidateId: item.candidateId, decisions: item.memories.map((memory: Memory) => ({
          memoryId: memory.id, action: "ignore", reason: "Independent fact" })),
      })) });
    } };
    let capture = new CaptureService({ ...identity, queue, client, model });
    // Act: durable rejected receipt is available to the next process for field correction.
    const queued = await capture.enqueue(snapshot(project));
    await capture.checkpoint();
    const restarted = new DurableQueueStore({ directory, ...identity });
    capture = new CaptureService({ ...identity, queue: restarted, client, model });
    await capture.checkpoint();
    // Assert: actual validation details reached the model, and corrected fields were saved once.
    assert.match(JSON.stringify(failure), /HTTP 400/);
    assert.match(JSON.stringify(failure), /title/);
    const job = (await restarted.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    const outcome = job.candidateOutcomes.fact as any;
    assert.equal((await client.get(outcome.memoryId)).title, "Storage");
    const memories = await client.search({ query: "SQLite", query_context: "Validation",
      project_ids: [project.id], strict_project_filter: true });
    assert.equal(memories.length, 1);
  });

test("uncertain create responses never authorize another accepted write", async (t) => {
  // Arrange: server accepted the write, but its response was lost.
  const { directory, queue, client, inputs } = await fixture(t);
  const create = client.create.bind(client);
  client.create = async (input) => {
    await create(input);
    throw new ForgetfulHttpError("HTTP 503: response outcome unknown", 503, "outcome unknown");
  };
  let corrections = 0;
  const model = { async complete(request: ModelRequest) {
    if (request.purpose === "capture") return answer(request, { candidates: [fact] });
    if (request.submission!.name === "submit_capture_decision")
      return answer(request, { action: "create" });
    corrections++;
    return { candidate: fact };
  } };
  const capture = new CaptureService({ ...identity, queue, client, model });
  // Act.
  const queued = await capture.enqueue(snapshot());
  await capture.checkpoint();
  const restarted = new DurableQueueStore({ directory, ...identity });
  await new CaptureService({ ...identity, queue: restarted, client, model }).checkpoint();
  // Assert: receipts protect the accepted mutation across a process restart.
  assert.equal(inputs.length, 1);
  assert.equal(corrections, 0);
  assert.equal((await restarted.getJob(queued.jobId))?.status, "paused");
});

test("model can supersede multiple unsupplied shared targets with one replacement", async (t) => {
  // Arrange: neither target was returned by overlap search; one is shared across projects.
  const { queue, client, inputs, saved } = await fixture(t);
  saved.set(1, { ...fact, id: 1, project_ids: [7, 9] } as unknown as Memory);
  saved.set(2, { ...fact, id: 2, project_ids: [9] } as unknown as Memory);
  const capture = new CaptureService({ ...identity, queue, client, model: {
    async complete(request) {
      return answer(request, request.purpose === "capture" ? { candidates: [fact] }
        : { action: "supersede", conflictingMemoryId: 1, conflictingMemoryIds: [2] });
    },
  } });
  // Act.
  const queued = await capture.enqueue(snapshot());
  await capture.checkpoint();
  // Assert: every selected target points to the single replacement without explanation gates.
  assert.equal((await queue.getJob(queued.jobId))?.status, "complete",
      (await queue.getJob(queued.jobId))?.lastError);
  assert.equal(inputs.length, 1);
  assert.equal(saved.get(1)?.is_obsolete, true);
  assert.equal(saved.get(2)?.is_obsolete, true);
  assert.equal(saved.get(1)?.superseded_by, saved.get(2)?.superseded_by);
});

test("large candidate lists chunk link reviews into no more than three per request", async (t) => {
  // Arrange: the server exposes the same existing lead to all six newly saved facts.
  const { queue, client, inputs, saved } = await fixture(t);
  saved.set(1, { ...fact, id: 1, project_ids: [7], linked_memory_ids: [] } as unknown as Memory);
  client.search = async () => [saved.get(1)!];
  client.knowledge = {
    async searchEntities() { return []; }, async getRelationships() { return []; },
    async linkMemories() {}, async unlinkMemories() {},
  } as any;
  const chunks: number[] = [];
  const capture = new CaptureService({ ...identity, queue, client, model: {
    async complete(request) {
      if (request.purpose === "capture") return answer(request, { candidates:
        Array.from({ length: 6 }, (_, index) => ({ ...fact, id: `fact-${index}` })) });
      const candidates = (request.input as any).candidates;
      if (request.submission!.name === "submit_capture_decisions")
        return answer(request, { decisions: candidates.map((item: any) => ({
          candidateId: item.candidate.id, action: "create" })) });
      chunks.push(candidates.length);
      return answer(request, { reviews: candidates.map((item: any) => ({
        candidateId: item.candidateId, decisions: item.memories.map((memory: Memory) => ({
          memoryId: memory.id, action: "ignore", reason: "No connection requested" })),
      })) });
    },
  } });
  // Act.
  const queued = await capture.enqueue(snapshot());
  await capture.checkpoint();
  // Assert: uncapped extraction and overlap fit four charged tasks with two link chunks.
  assert.equal((await queue.getJob(queued.jobId))?.status, "complete",
      (await queue.getJob(queued.jobId))?.lastError);
  assert.equal(inputs.length, 6);
  assert.deepEqual(chunks, [3, 3]);
});

test("resource field correction preserves the accepted memory and completed entity receipts",
  realOptions, async (t) => {
    // Arrange: a real resource POST is rejected after memory and first entity succeeded.
    const baseUrl = await startForgetful(t);
    const client = new ApiForgetfulClient({ baseUrl });
    const project = await client.createProject({ name: "Resources", description: "Correction",
      repo_name: "test/resource-correction" });
    const { directory, queue } = await fixture(t);
    const first = { key: "db", input: { name: "Database", entity_type: "System" } };
    const bad = { key: "service", input: { name: "Service", entity_type: "NotAType" } };
    const proposed = { ...fact, entities: [first, bad], documents: [{ key: "notes",
      input: { title: "Notes", description: "", content: "Resource correction" } }] };
    let corrections = 0, failure: any;
    const model = { async complete(request: ModelRequest) {
      if (request.purpose === "capture") return answer(request, { candidates: [proposed] });
      if (request.submission!.name === "submit_capture_decision")
        return answer(request, { action: "create" });
      if (request.submission!.name === "submit_capture_correction") {
        corrections++; failure = request.input;
        return answer(request, { candidate: { ...proposed, documents: [{ key: "notes",
          input: { ...proposed.documents[0].input, description: "Details" } }], entities: [first,
          { ...bad, input: { ...bad.input, entity_type: "System" } }] } });
      }
      return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
        candidateId: item.candidateId, decisions: item.memories.map((memory: Memory) => ({
          memoryId: memory.id, action: "ignore", reason: "Independent" })),
      })) });
    } };
    let capture = new CaptureService({ ...identity, queue, client, model });
    // Act: restart with the accepted memory and partial resource state.
    const queued = await capture.enqueue(snapshot(project));
    await capture.checkpoint();
    const partial = (await queue.getJob(queued.jobId))!.candidateOutcomes.fact as any;
    const memoryId = partial.memoryId;
    const entityId = failure.outcome.knowledgeState.entities[0].id;
    const restarted = new DurableQueueStore({ directory, ...identity });
    capture = new CaptureService({ ...identity, queue: restarted, client, model });
    await capture.checkpoint();
    // Assert: raw error and completed receipt reached correction; no completed create replayed.
    assert.equal(corrections, 1);
    assert.match(JSON.stringify(failure), /HTTP 400/);
    assert.match(JSON.stringify(failure), /entity_type/);
    const final = (await restarted.getJob(queued.jobId))!;
    assert.equal(final.status, "complete", final.lastError);
    const outcome = final.candidateOutcomes.fact as any;
    assert.equal(outcome.memoryId, memoryId);
    assert.equal((await client.knowledge.getEntity(entityId)).name, "Database");
    assert.equal((await client.knowledge.searchEntities("Database")).length, 1);
    assert.equal((await client.knowledge.searchEntities("Service")).length, 1);
    assert.equal((await client.get(memoryId)).document_ids?.length, 1);
  });

test("legacy resolution forwards server fields and unsupplied cross-project attachments",
  realOptions, async (t) => {
    // Arrange: human handoff origin stays validated; stored fields and associations use REST rules.
    const baseUrl = await startForgetful(t);
    const client = new ApiForgetfulClient({ baseUrl });
    const project = await client.createProject({ name: "Origin", description: "Origin",
      repo_name: "test/resolution-origin" });
    const foreign = await client.createProject({ name: "Foreign", description: "Foreign",
      repo_name: "test/resolution-foreign" });
    const old = await client.create({ ...fact, project_ids: [project.id, foreign.id] });
    const document = await client.knowledge.createDocument({ title: "Reference",
      description: "Foreign reference", content: "Evidence", tags: [], project_id: foreign.id });
    const { queue } = await fixture(t);
    const now = new Date().toISOString();
    await queue.addConflict({ id: "resolution", candidateId: fact.id, binding: identity,
      sessionId: "session", branchId: "branch", context: snapshot(project).context,
      destinationProjectId: project.id, oldMemoryId: old.id, oldMemory: await client.get(old.id),
      candidate: fact, sourceEntryIds: ["user"], evidence: ["Use SQLite"], reason: "Clarify",
      status: "pending", createdAt: now, updatedAt: now });
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        const { id: _id, evidenceType: _kind, ...fields } = fact;
        return answer(request, { ...fields, context: "", title: " ",
          importance: "8", keywords: [""], sourceEntryIds: ["correction"],
          documentIds: [document.id], codeArtifactIds: [], entityIds: [], memoryIds: [],
          fileIds: [], sourceFiles: Array(21).fill(""), encodingVersion: "release" });
      },
    } });
    // Act.
    const result = await capture.resolveConflict("resolution", { action: "supersede",
      evidenceEntryIds: ["correction"], additionalEntries: [{ id: "correction", role: "user",
        text: "Confirmed SQLite" }] });
    // Assert: scope and nonblank-field restrictions do not override the model's instructions.
    assert.equal(result.status, "resolved");
    const response = await fetch(`${baseUrl}/memories/${result.conflict.replacementId}`);
    const saved = await response.json() as Memory;
    assert.equal(saved.title, " ");
    assert.equal(saved.context, "");
    assert.equal(saved.encoding_version, "release");
    assert.deepEqual(saved.document_ids, [document.id]);
  });

test("uncertain accepted resource creates stay pending across restart without correction",
  realOptions, async (t) => {
    // Arrange: memory succeeded and entity was accepted before its response was lost.
    const baseUrl = await startForgetful(t);
    const setup = new ApiForgetfulClient({ baseUrl });
    const project = await setup.createProject({ name: "Uncertain", description: "Resources",
      repo_name: "test/uncertain-resource" });
    let creates = 0, corrections = 0;
    const client = new ApiForgetfulClient({ baseUrl, fetchImpl: async (url, init) => {
      if (init?.method === "POST" && String(url).endsWith("/entities")) {
        creates++;
        const accepted = await fetch(url, init);
        assert.equal(accepted.status, 201);
        return new Response("Entity accepted but reply lost", { status: 503 });
      }
      return fetch(url, init);
    } });
    const { directory, queue } = await fixture(t);
    const candidate = { ...fact, entities: [{ key: "db", input: {
      name: "Database", entity_type: "System" } }] };
    const model = { async complete(request: ModelRequest) {
      if (request.purpose === "capture") return answer(request, { candidates: [candidate] });
      if (request.submission!.name === "submit_capture_decision")
        return answer(request, { action: "create" });
      corrections++;
      return answer(request, { candidate });
    } };
    const capture = new CaptureService({ ...identity, queue, client, model });
    // Act.
    const queued = await capture.enqueue(snapshot(project));
    await capture.checkpoint();
    const restarted = new DurableQueueStore({ directory, ...identity });
    await new CaptureService({ ...identity, queue: restarted, client, model }).checkpoint();
    // Assert: no second resource POST, no retry/model correction, receipts remain durable.
    const job = (await restarted.getJob(queued.jobId))!;
    assert.equal(creates, 1);
    assert.equal(corrections, 0);
    assert.equal(job.status, "paused");
    const outcome = job.candidateOutcomes.fact as any;
    assert.equal(outcome.creation.status, "completed");
    assert.equal(outcome.knowledgeState.pendingCreates.length, 1);
    assert.equal((await setup.get(outcome.memoryId)).content, fact.content);
    assert.equal((await setup.knowledge.searchEntities("Database")).length, 1);
  });

test("model can reuse unsupplied resources whose keys were not in the candidate proposal",
  realOptions, async (t) => {
    // Arrange: resource IDs are model-directed, independent of supplied enrichment records.
    const baseUrl = await startForgetful(t);
    const client = new ApiForgetfulClient({ baseUrl });
    const project = await client.createProject({ name: "Reuse", description: "Target",
      repo_name: "test/reuse" });
    const foreign = await client.createProject({ name: "Existing", description: "Resources",
      repo_name: "test/reuse-foreign" });
    const document = await client.knowledge.createDocument({ title: "Existing reference",
      description: "Reference", content: "Stored resource", tags: [], project_id: foreign.id });
    const entity = await client.knowledge.createEntity({ name: "Existing component",
      entity_type: "System", tags: [], aka: [], project_ids: [foreign.id] });
    const { queue } = await fixture(t);
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: [fact] });
        if (request.submission!.name === "submit_capture_decision") return answer(request, {
          action: "create", reuse: { documents: [{ key: "reference", id: document.id }],
            entities: [{ key: "component", id: entity.id }] }, entityMemoryKeys: ["component"],
        });
        return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
          candidateId: item.candidateId, decisions: item.memories.map((memory: Memory) => ({
            memoryId: memory.id, action: "ignore", reason: "Independent" })),
        })) });
      },
    } });
    // Act.
    const queued = await capture.enqueue(snapshot(project));
    await capture.checkpoint();
    // Assert: selections are executed, without being silently dropped as unproposed keys.
    const outcome = (await queue.getJob(queued.jobId))!.candidateOutcomes.fact as any;
    const saved = await client.get(outcome.memoryId);
    assert.deepEqual(saved.document_ids, [document.id]);
    assert.deepEqual(await client.getMemoryEntityIds(saved.id), [entity.id]);
  });

test("forward sibling enrichment executes after its selected sibling is saved", async (t) => {
  // Arrange: explicit sibling selection need not point backward or remain in the same project.
  const { queue, client, inputs, saved } = await fixture(t);
  const documents = new Map<number, any>();
  client.knowledge = {
    async searchEntities() { return []; }, async getRelationships() { return []; },
    async linkMemories() {}, async unlinkMemories() {},
    async listDocuments() { return []; },
    async createDocument(input: any) {
      const document = { ...input, id: 1 }; documents.set(1, document); return document;
    },
    async getDocument(id: number) { return documents.get(id); },
    async updateMemory(id: number, update: any) {
      const memory = { ...saved.get(id), ...update };
      saved.set(id, memory as Memory); return memory;
    },
  } as any;
  const proposed = [{ ...fact, id: "enrich", destinationProjectId: 9,
    documents: [{ key: "notes", input: { title: "Notes", description: "Details",
      content: "Reference", tags: [] } }] }, { ...fact, id: "saved" }];
  const capture = new CaptureService({ ...identity, queue, client, model: {
    async complete(request) {
      if (request.purpose === "capture") return answer(request, { candidates: proposed });
      if (request.submission!.name === "submit_capture_decisions") return answer(request, {
        decisions: [{ candidateId: "enrich", action: "skip", enrich: true,
          equivalentCandidateId: "saved" }, { candidateId: "saved", action: "create" }],
      });
      return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
        candidateId: item.candidateId, decisions: item.memories.map((memory: Memory) => ({
          memoryId: memory.id, action: "ignore", reason: "No selected edge" })),
      })) });
    },
  } });
  // Act.
  const queued = await capture.enqueue(snapshot());
  await capture.checkpoint();
  // Assert: one memory is saved and then receives the explicitly selected resource.
  assert.equal((await queue.getJob(queued.jobId))?.status, "complete",
      (await queue.getJob(queued.jobId))?.lastError);
  assert.equal(inputs.length, 1);
  assert.deepEqual(saved.get(101)?.document_ids, [1]);
  assert.equal(documents.get(1)?.project_id, 9);
});

test("opposite link instructions across review chunks are rejected before connection writes",
  async (t) => {
    // Arrange: six candidates need two review submissions; two select the same edge oppositely.
    const { queue, client, saved } = await fixture(t);
    saved.set(1, { ...fact, id: 1, project_ids: [7] } as unknown as Memory);
    client.search = async () => [saved.get(1)!];
    const mutations: string[] = [];
    client.knowledge = {
      async searchEntities() { return []; }, async getRelationships() { return []; },
      async linkMemories(id: number, targets: number[]) {
        mutations.push(`add:${id}:${targets[0]}`);
      },
      async unlinkMemories(id: number, target: number) {
        mutations.push(`remove:${id}:${target}`);
      },
    } as any;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates:
          Array.from({ length: 6 }, (_, index) => ({ ...fact, id: `fact-${index}` })) });
        const candidates = (request.input as any).candidates;
        if (request.submission!.name === "submit_capture_decisions")
          return answer(request, { decisions: candidates.map((item: any) => ({
            candidateId: item.candidate.id, action: "create" })) });
        return answer(request, { reviews: candidates.map((item: any) => ({
          candidateId: item.candidateId, decisions: item.memories.map((memory: Memory) => ({
            memoryId: memory.id, action: item.candidateId === "fact-0" && memory.id === 104
              ? "add" : item.candidateId === "fact-3" && memory.id === 101 ? "reject" : "ignore",
            reason: "Selected connection" })),
        })) });
      },
    } });
    // Act.
    await capture.enqueue(snapshot());
    const result = await capture.checkpoint();
    // Assert: L5 coverage is job-wide even though each request is bounded to three reviews.
    assert.match(result.errors.join(" "), /Contradictory judgments/);
    assert.deepEqual(mutations, []);
  });

test("multiple predecessor reviews resume after four tasks without replaying completed targets",
  realOptions, async (t) => {
    // Arrange: three predecessor reviews exceed the first pass's remaining task budget.
    const baseUrl = await startForgetful(t);
    const setup = new ApiForgetfulClient({ baseUrl });
    const project = await setup.createProject({ name: "Supersede", description: "Three targets",
      repo_name: "test/multi-supersede" });
    const foreign = await setup.createProject({ name: "Other scope", description: "Targets",
      repo_name: "test/multi-supersede-foreign" });
    const leadId = (await setup.create({ ...fact, title: "Independent SQLite reference",
      project_ids: [project.id] })).id;
    const originals: number[] = [], documentIds: number[] = [];
    for (let index = 0; index < 3; index++) {
      const document = await setup.knowledge.createDocument({ title: `Reference ${index}`,
        description: "Prior evidence", content: "Useful reference", tags: [],
        project_id: project.id });
      documentIds.push(document.id);
      originals.push((await setup.create({ ...fact, title: `Old claim ${index}`,
        project_ids: index === 1 ? [project.id, foreign.id]
          : index === 2 ? [foreign.id] : [project.id], document_ids: [document.id] })).id);
    }
    let creates = 0, links = 0;
    const deletions: string[] = [];
    const client = new ApiForgetfulClient({ baseUrl, fetchImpl: async (url, init) => {
      if (init?.method === "POST" && String(url).endsWith("/memories")) creates++;
      if (init?.method === "DELETE") deletions.push(String(url));
      if (init?.method === "POST" && String(url).endsWith("/links")) links++;
      return fetch(url, init);
    } });
    const { directory, queue } = await fixture(t);
    const reviewed: number[] = [];
    const model = { async complete(request: ModelRequest) {
      if (request.purpose === "capture") return answer(request, { candidates: [fact] });
      if (request.submission!.name === "submit_capture_decision")
        return answer(request, { action: "supersede", conflictingMemoryIds: originals });
      const item = (request.input as any).candidates[0];
      assert.equal(item.completedWrites.previousReviews?.length ?? 0, reviewed.length);
      reviewed.push(item.previous.memory.id);
      return answer(request, { reviews: [{ candidateId: item.candidateId,
        decisions: item.memories.map((memory: Memory) => ({ memoryId: memory.id,
          action: memory.id === leadId ? "add" : "ignore",
          reason: "Preserve only the independent reference" })),
        preservation: { documentIds: [...item.memory.document_ids,
          ...item.previous.documents.map((document: any) => document.id)],
          codeArtifactIds: [], entityIds: [] },
      }] });
    } };
    let capture = new CaptureService({ ...identity, queue, client, model });
    // Act: restart after the four-task limit interrupted preparation for predecessor three.
    const queued = await capture.enqueue(snapshot(project));
    const progress = await capture.checkpoint();
    const pending = (await queue.getJob(queued.jobId))!;
    assert.deepEqual(progress.errors, []);
    assert.equal(pending.attempts, 0);
    assert.equal(pending.callCount, 0);
    assert.equal(pending.status, "pending");
    assert.equal((pending.candidateOutcomes.fact as any).supersededMemoryIds.length, 2);
    const restarted = new DurableQueueStore({ directory, ...identity });
    capture = new CaptureService({ ...identity, queue: restarted, client, model });
    await capture.checkpoint();
    // Assert: one replacement, three reviewed and completed targets, no duplicated deletes.
    const final = (await restarted.getJob(queued.jobId))!;
    assert.equal(final.status, "complete", final.lastError);
    assert.equal(final.callCount, 1);
    assert.equal(creates, 1);
    assert.equal(deletions.length, 3);
    assert.equal(links, 1);
    assert.deepEqual(reviewed, originals);
    const replacementId = (final.candidateOutcomes.fact as any).replacementId;
    for (const id of originals) assert.equal((await setup.get(id)).superseded_by, replacementId);
    assert.deepEqual((await setup.get(replacementId)).document_ids, documentIds);
    assert.deepEqual((await setup.get(replacementId)).project_ids, [project.id]);
  });

test("uncertain acceptance on the third attempt retains evidence instead of expiring receipts",
  async (t) => {
    // Arrange: two genuine provider failures are followed by an accepted write with lost response.
    const { queue, client, inputs } = await fixture(t);
    const create = client.create.bind(client);
    client.create = async (input) => {
      await create(input);
      throw new ForgetfulHttpError("Accepted but receipt lost", 503, "Accepted but receipt lost");
    };
    let extractions = 0;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") {
          if (++extractions < 3) throw new Error("Provider unavailable");
          return answer(request, { candidates: [fact] });
        }
        return answer(request, { action: "create" });
      },
    } });
    // Act.
    const queued = await capture.enqueue(snapshot());
    await capture.checkpoint();
    await capture.checkpoint();
    await capture.checkpoint();
    // Assert: uncertainty remains pending with original evidence and durable mutation receipts.
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "paused");
    assert.equal(job.attempts, 2);
    assert.equal(job.snapshot.entries.length, 3);
    assert.equal((job.candidateOutcomes.fact as any).creation.status, "unknown");
    assert.equal(inputs.length, 1);
  });

test("global queued capture reviews cross-project links and resumes without duplicate writes",
  async (t) => {
    // Arrange: global review includes foreign/shared records but not obsolete ones.
    const { directory, queue, client, inputs, saved } = await fixture(t);
    for (const [id, projects] of [[1, [7]], [2, [9]], [3, [7, 9]], [4, [9]],
      [5, [9]]] as const) {
      saved.set(id, { ...fact, id, project_ids: [...projects], linked_memory_ids: [],
        is_obsolete: id === 4 } as unknown as Memory);
    }
    const create = client.create.bind(client);
    client.create = async (input) => {
      const created = await create(input);
      saved.get(created.id)!.linked_memory_ids = [1, 2, 3, 4];
      return { ...created, autoLinkedMemoryIds: [1, 2, 3, 4] };
    };
    const get = client.get.bind(client);
    let interrupt = true;
    client.get = async (id) => {
      if (id === 5 && interrupt) {
        interrupt = false;
        throw new ForgetfulHttpError("HTTP 503: temporary target read failure", 503, "read failed");
      }
      return get(id);
    };
    const operations: string[] = [];
    client.knowledge = {
      async linkMemories(id: number, ids: number[]) {
        operations.push(`add:${ids.join(",")}`);
        saved.get(id)!.linked_memory_ids!.push(...ids);
      },
      async unlinkMemories(id: number, target: number) {
        operations.push(`reject:${target}`);
        saved.get(id)!.linked_memory_ids = saved.get(id)!.linked_memory_ids!
          .filter((linked) => linked !== target);
      },
    } as any;
    const reviewed: any[] = [];
    const model = { async complete(request: ModelRequest) {
      if (request.purpose === "capture") return answer(request, { candidates: [fact] });
      if (request.submission!.name === "submit_capture_decision")
        return answer(request, { action: "create" });
      const item = (request.input as any).candidates[0];
      reviewed.push({ input: request.input, policy: request.policy });
      return answer(request, { reviews: [{ candidateId: "fact", decisions: [
        ...item.memories.filter((memory: Memory) => memory.id !== 2).map((memory: Memory) => ({
          memoryId: memory.id, action: "keep", reason: "Useful stored supporting record" })),
        { memoryId: 2, action: "reject", reason: "Unhelpful connection to a different decision" },
        { memoryId: 5, action: "add", reason: "Known related constraint in another project" },
      ] }] });
    } };
    const capture = new CaptureService({ ...identity, queue, client, model });

    // Act: save and unlink succeed; a target read fails before the add, then restart and retry.
    const queued = await capture.enqueue(snapshot());
    await capture.checkpoint();
    const pending = (await queue.getJob(queued.jobId))!;
    const restarted = new DurableQueueStore({ directory, ...identity });
    await new CaptureService({ ...identity, queue: restarted, client, model }).checkpoint();

    // Assert through the model boundary, stored outcome and durable queue receipts.
    assert.deepEqual(reviewed[0].input.candidates[0].memories.map((m: Memory) => m.id), [1, 2, 3]);
    assert.equal(reviewed[0].input.scope, "global");
    assert.match(reviewed[0].policy, /global.*cross-project/i);
    assert.equal(pending.status, "pending");
    assert.match(pending.lastError!, /temporary target read failure/);
    assert.equal(reviewed.length, 1, "A read outage resumes the saved connection decisions");
    const job = (await restarted.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(inputs.length, 1, "Retry must reuse the successful capture creation");
    assert.deepEqual(inputs[0]!.project_ids, [7], "Link scope does not change capture destination");
    assert.deepEqual(operations, ["reject:2", "add:5"], "Completed unlink must not be repeated");
    const stored = await client.get((job.candidateOutcomes.fact as any).memoryId);
    assert.deepEqual(stored.linked_memory_ids, [1, 3, 4, 5]);
  });

test("project queued capture excludes foreign/shared records and blocks explicit foreign links",
  async (t) => {
    // Arrange: existing links cover a local, foreign and shared memory.
    const { queue, client, saved } = await fixture(t);
    for (const [id, projects] of [[1, [7]], [2, [9]], [3, [7, 9]]] as const)
      saved.set(id, { ...fact, id, project_ids: [...projects] } as unknown as Memory);
    const create = client.create.bind(client);
    client.create = async (input) => {
      const created = await create(input);
      saved.get(created.id)!.linked_memory_ids = [1, 2, 3];
      return created;
    };
    let writes = 0;
    client.knowledge = { async linkMemories() { writes++; }, async unlinkMemories() {} } as any;
    let review: any;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: [fact] });
        if (request.submission!.name === "submit_capture_decision")
          return answer(request, { action: "create" });
        review = request.input;
        return answer(request, { reviews: [{ candidateId: "fact", decisions: [
          { memoryId: 1, action: "keep", reason: "Related local fact" },
          { memoryId: 2, action: "add", reason: "Explicit foreign selection" },
        ] }] });
      },
    } });
    const input = snapshot();
    input.scope = "project";

    // Act.
    const queued = await capture.enqueue(input);
    await capture.checkpoint();
    await capture.checkpoint();

    // Assert: extra model-selected targets cannot bypass the persisted project boundary.
    assert.deepEqual(review.candidates[0].memories.map((m: Memory) => m.id), [1]);
    assert.equal(review.scope, "project");
    assert.equal(review.candidates[0].destinationProjectId, 7);
    assert.equal(writes, 0);
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "pending");
    assert.match(job.lastError!, /outside the destination project/);
  });

for (const action of ["add", "reject"] as const) {
  for (const obsolete of ["saved", "target"] as const) {
    test(`global queued capture blocks ${action} after ${obsolete} memory becomes obsolete`,
      async (t) => {
        // Arrange: an active foreign endpoint is reviewed, then obsoleted before dispatch.
        const { queue, client, saved } = await fixture(t);
        saved.set(1, { ...fact, id: 1, project_ids: [9], is_obsolete: false,
          linked_memory_ids: [] } as unknown as Memory);
        const create = client.create.bind(client);
        let root = 0, reviewed = false, writes = 0;
        client.create = async (input) => {
          const created = await create(input);
          root = created.id;
          saved.get(root)!.linked_memory_ids = [1];
          return created;
        };
        client.knowledge = { async linkMemories() { writes++; },
          async unlinkMemories() { writes++; } } as any;
        const capture = new CaptureService({ ...identity, queue, client,
          getMode: async () => {
            if (reviewed) {
              const id = obsolete === "saved" ? root : 1;
              saved.set(id, { ...saved.get(id)!, is_obsolete: true });
            }
            return "auto" as const;
          },
          model: { async complete(request) {
            if (request.purpose === "capture") return answer(request, { candidates: [fact] });
            if (request.submission!.name === "submit_capture_decision")
              return answer(request, { action: "create" });
            reviewed = true;
            return answer(request, { reviews: [{ candidateId: "fact", decisions: [
              { memoryId: 1, action, reason: "Judgment of the full active foreign record" },
            ] }] });
          } },
        });

        // Act.
        const queued = await capture.enqueue(snapshot());
        await capture.checkpoint();
        await capture.checkpoint();

        // Assert: global scope never permits mutation involving an obsolete memory.
        assert.equal(reviewed, true);
        assert.equal(writes, 0);
        const job = (await queue.getJob(queued.jobId))!;
        assert.equal(job.status, "pending");
        assert.match(job.lastError!, /obsolete/);
      });
  }
}

test("entity neighborhood searches aka, ranks exact matches over >8 substrings, and honors scope",
  realOptions, async (t) => {
    const baseUrl = await startForgetful(t);
    const client = new ApiForgetfulClient({ baseUrl });
    const project = await client.createProject({ name: "Dark Business",
      description: "Target project", repo_name: "test/dark-business" });
    const foreign = await client.createProject({ name: "Infra",
      description: "Foreign project", repo_name: "test/infra" });

    // Create the exact match first, then 9 newer substring matches that would push it past limit=8.
    const exactOrchestrator = await client.knowledge.createEntity({
      name: "Dark Orchestrator", entity_type: "System",
      aka: ["dark-orchestrator"], tags: [], project_ids: [project.id],
    });
    for (let i = 1; i <= 9; i++) {
      await client.knowledge.createEntity({
        name: `Dark Orchestrator Helper ${i}`, entity_type: "Other",
        custom_type: "Component", aka: [], tags: [], project_ids: [project.id],
      });
    }
    const foreignDevice = await client.knowledge.createEntity({
      name: "bosgame", entity_type: "Device",
      aka: ["metroplex", "192.168.1.202"], tags: [], project_ids: [foreign.id],
    });

    const proposed = {
      ...fact,
      entities: [
        { key: "orch", sourceEntryIds: ["u1"], input: {
          name: "Dark Orchestrator", entity_type: "System", aka: ["dark-orchestrator"],
        } },
        { key: "host", sourceEntryIds: ["u1"], input: {
          name: "Metroplex", entity_type: "Device", aka: ["bosgame"],
        } },
      ],
    };

    const runWithScope = async (scope: "global" | "project") => {
      const { queue } = await fixture(t);
      let seenEntities: Array<{ id: number; name: string }> = [];
      const capture = new CaptureService({ ...identity, queue, client, model: {
        async complete(request) {
          if (request.purpose === "capture") return answer(request, { candidates: [proposed] });
          if (request.submission!.name === "submit_capture_decision") {
            seenEntities = (request.input as any).neighborhood.entities;
            return answer(request, { action: "skip", reason: "Inspection only" });
          }
          return answer(request, { reviews: [] });
        },
      } });
      const snap = snapshot(project);
      snap.id = `snap-${scope}`;
      snap.scope = scope;
      const queued = await capture.enqueue(snap);
      await capture.checkpoint();
      assert.equal((await queue.getJob(queued.jobId))!.status, "complete");
      return seenEntities;
    };

    const globalEntities = await runWithScope("global");
    assert.ok(globalEntities.some((e) => e.id === exactOrchestrator.id),
      "exact name match must rank ahead of >8 newer substring matches");
    assert.ok(globalEntities.some((e) => e.id === foreignDevice.id),
      "global scope must surface cross-project entity matched via aka");

    const projectEntities = await runWithScope("project");
    assert.ok(projectEntities.some((e) => e.id === exactOrchestrator.id),
      "project scope must still surface destination-project exact match");
    assert.ok(!projectEntities.some((e) => e.id === foreignDevice.id),
      "project scope must exclude foreign-project entities from neighborhood");
  });

test("batch sibling resource reuse orders siblings and creates one shared entity",
  realOptions, async (t) => {
    const baseUrl = await startForgetful(t);
    const client = new ApiForgetfulClient({ baseUrl });
    const project = await client.createProject({ name: "Sibling Entity Reuse",
      description: "Target project", repo_name: "test/sibling-entity-reuse" });
    const { queue } = await fixture(t);
    const sharedEntity = {
      key: "crm",
      sourceEntryIds: ["u1"],
      input: { name: "Surely CRM Leads", entity_type: "System", aka: ["Dark Leads"], tags: [] },
    };
    // Put the reusing candidate first to prove topological ordering runs the creator first.
    const proposed = [
      { ...fact, id: "second", title: "Second fact", content: "Second fact using CRM.",
        entities: [sharedEntity] },
      { ...fact, id: "first", title: "First fact", content: "First fact using CRM.",
        entities: [sharedEntity] },
    ];
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: proposed });
        if (request.submission!.name === "submit_capture_decisions") {
          return answer(request, { decisions: [
            { candidateId: "second", action: "create", entityMemoryKeys: ["crm"],
              reuse: { entities: [{ key: "crm", candidateId: "first", resourceKey: "crm" }] } },
            { candidateId: "first", action: "create", entityMemoryKeys: ["crm"] },
          ] });
        }
        return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
          candidateId: item.candidateId,
          decisions: item.memories.map((memory: Memory) => ({
            memoryId: memory.id, action: "ignore", reason: "Independent facts",
          })),
        })) });
      },
    } });

    const queued = await capture.enqueue(snapshot(project));
    await capture.checkpoint();

    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    const entities = await client.knowledge.searchEntities("Surely CRM Leads", 10);
    assert.equal(entities.length, 1, "sibling candidates must share one created entity");
    assert.deepEqual(entities[0]!.aka, ["Dark Leads"]);
    const firstId = (job.candidateOutcomes.first as any).memoryId;
    const secondId = (job.candidateOutcomes.second as any).memoryId;
    assert.deepEqual(await client.getMemoryEntityIds(firstId), [entities[0]!.id]);
    assert.deepEqual(await client.getMemoryEntityIds(secondId), [entities[0]!.id]);
  });

test("sibling resource reuse rejects invalid shapes, self-targets, and dependency cycles",
  async (t) => {
    const { queue, client } = await fixture(t);
    const rejections: string[] = [];
    let batchCalls = 0;
    let correctionSeen = false;
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async listDocuments() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async createEntity(input: any) { return { ...input, id: 55 }; },
      async getEntity(id: number) {
        return { id, name: "CRM", entity_type: "System", aka: [], tags: [], project_ids: [7] };
      },
      async linkEntityMemory() {},
    } as any;
    const sharedEntity = {
      key: "crm", sourceEntryIds: ["u1"],
      input: { name: "CRM", entity_type: "System", aka: [] },
    };
    const proposed = [
      { ...fact, id: "a", title: "Fact A", content: "Fact A.", entities: [sharedEntity] },
      { ...fact, id: "b", title: "Fact B", content: "Fact B.", entities: [sharedEntity] },
    ];
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: proposed });
        if (request.submission!.name === "submit_capture_decisions") {
          batchCalls += 1;
          // Verify invalid reuse shapes fail in-turn validation before submitting a cycle.
          for (const badReuse of [
            [{ key: "crm" }],
            [{ key: "crm", id: 1, candidateId: "b", resourceKey: "crm" }],
            [{ key: "crm", candidateId: "a", resourceKey: "crm" }],
          ]) {
            assert.throws(
              () => request.submission!.validate({ decisions: [
                { candidateId: "a", action: "create", reuse: { entities: badReuse } },
                { candidateId: "b", action: "create" },
              ] }),
              (err: unknown) => { rejections.push(String(err)); return true; },
            );
          }
          // Submit a mutual cycle so processCandidates routes it to immediate correction.
          return answer(request, { decisions: [
            { candidateId: "a", action: "create", entityMemoryKeys: ["crm"],
              reuse: { entities: [{ key: "crm", candidateId: "b", resourceKey: "crm" }] } },
            { candidateId: "b", action: "create", entityMemoryKeys: ["crm"],
              reuse: { entities: [{ key: "crm", candidateId: "a", resourceKey: "crm" }] } },
          ] });
        }
        if (request.submission!.name === "submit_capture_correction") {
          correctionSeen = true;
          await request.readTools!.find((tool) => tool.name === "report_capture_execution_failure")!
            .execute({}, new AbortController().signal);
          // Break the cycle by letting this candidate create the entity instead of reusing.
          return answer(request, {
            candidate: (request.input as any).candidate,
            decision: { action: "create", entityMemoryKeys: ["crm"] },
          });
        }
        return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
          candidateId: item.candidateId,
          decisions: item.memories.map((memory: Memory) => ({
            memoryId: memory.id, action: "ignore", reason: "Independent",
          })),
        })) });
      },
    } });

    const queued = await capture.enqueue(snapshot());
    await capture.checkpoint();
    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(batchCalls, 1);
    assert.equal(rejections.length, 3);
    assert.equal(correctionSeen, true, "sibling resource reuse cycle must trigger correction");
    assert.equal(job.status, "complete", job.lastError);
  });

test("entity neighborhood ranks alias-only hits, marks >11-term truncation, caps 24 probes, and filters secrets",
  async (t) => {
    const { queue, client } = await fixture(t);
    const queried: string[] = [];
    const probed: number[] = [];
    const secretEntity = {
      id: 1, name: "Gateway", entity_type: "System", aka: [],
      notes: "token=ghp_123456789012345678901234567890123456", tags: [], project_ids: [7],
    };
    const aliasOnlyMatch = {
      id: 2, name: "Primary Ingress", entity_type: "System", aka: ["gw-alias"],
      tags: [], project_ids: [7],
    };
    const foreignSubstrings = Array.from({ length: 30 }, (_, index) => ({
      id: 100 + index, name: `Gateway Sub ${index}`, entity_type: "System", aka: [],
      tags: [], project_ids: [9],
    }));
    const allById = new Map<number, any>([
      [1, secretEntity], [2, aliasOnlyMatch], ...foreignSubstrings.map((e) => [e.id, e] as const),
    ]);
    client.knowledge = {
      async searchEntities(query: string) {
        queried.push(query);
        if (query === "Gateway") return [...foreignSubstrings, secretEntity];
        if (query === "gw-alias") return [aliasOnlyMatch];
        return [];
      },
      async getEntity(id: number) {
        probed.push(id);
        return allById.get(id);
      },
      async getRelationships() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
    } as any;

    // Supply 12 aliases (+1 name = 13 unique terms) to trigger the 11-term cap and truncation flag.
    const aliases = ["gw-alias", ...Array.from({ length: 11 }, (_, i) => `extra-alias-${i}`)];
    const proposed = {
      ...fact,
      entities: [{ key: "gw", sourceEntryIds: ["u1"], input: {
        name: "Gateway", entity_type: "System", aka: aliases,
      } }],
    };
    let observedNeighborhood: any;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: [proposed] });
        if (request.submission!.name === "submit_capture_decision") {
          observedNeighborhood = (request.input as any).neighborhood;
          return answer(request, { action: "skip", reason: "Inspection only" });
        }
        return answer(request, { reviews: [] });
      },
    } });

    const snap = snapshot();
    snap.scope = "project";
    const queued = await capture.enqueue(snap);
    await capture.checkpoint();

    assert.equal((await queue.getJob(queued.jobId))!.status, "complete");
    assert.equal(queried.length, 11, "search terms must cap at 11");
    assert.equal(observedNeighborhood.truncated, true, "term cap and probe cap must set truncated");
    assert.equal(probed.length, 24, "getEntity probes must stop at the 24-probe ceiling");
    assert.deepEqual(observedNeighborhood.entities.map((e: any) => e.id), [2],
      "exact alias match must surface while sensitive exact-name match and foreign substrings are excluded");
  });

test("project scope blocks cross-project sibling entity reuse before creation",
  realOptions, async (t) => {
    const baseUrl = await startForgetful(t);
    const client = new ApiForgetfulClient({ baseUrl });
    const project = await client.createProject({ name: "Primary",
      description: "Primary project", repo_name: "test/primary" });
    const foreign = await client.createProject({ name: "Secondary",
      description: "Secondary project", repo_name: "test/secondary" });
    const { queue } = await fixture(t);

    let creations = 0;
    const origCreate = client.create.bind(client);
    client.create = async (input) => { creations += 1; return origCreate(input); };

    let correctionTriggered = false;
    let creationsAtCorrection = -1;
    const proposed = [
      { ...fact, id: "foreign-cand", title: "Foreign fact", content: "Foreign fact.",
        destinationProjectId: foreign.id,
        entities: [{ key: "crm", sourceEntryIds: ["u1"], input: {
          name: "Foreign CRM", entity_type: "System", aka: [], tags: [],
        } }] },
      { ...fact, id: "local-cand", title: "Local fact", content: "Local fact.",
        destinationProjectId: project.id,
        entities: [{ key: "crm", sourceEntryIds: ["u1"], input: {
          name: "Local CRM", entity_type: "System", aka: [], tags: [],
        } }] },
    ];
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: proposed });
        if (request.submission!.name === "submit_capture_decisions") {
          return answer(request, { decisions: [
            { candidateId: "foreign-cand", action: "create", entityMemoryKeys: ["crm"] },
            { candidateId: "local-cand", action: "create", entityMemoryKeys: ["crm"],
              reuse: { entities: [{ key: "crm", candidateId: "foreign-cand", resourceKey: "crm" }] } },
          ] });
        }
        if (request.submission!.name === "submit_capture_correction") {
          correctionTriggered = true;
          creationsAtCorrection = creations;
          await request.readTools!.find((tool) => tool.name === "report_capture_execution_failure")!
            .execute({}, new AbortController().signal);
          return answer(request, {
            candidate: (request.input as any).candidate,
            decision: { action: "create", entityMemoryKeys: ["crm"] },
          });
        }
        return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
          candidateId: item.candidateId,
          decisions: item.memories.map((memory: Memory) => ({
            memoryId: memory.id, action: "ignore", reason: "Independent",
          })),
        })) });
      },
    } });

    const snap = snapshot(project);
    snap.scope = "project";
    const queued = await capture.enqueue(snap);
    await capture.checkpoint();

    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(correctionTriggered, true, "cross-project sibling reuse must trigger correction");
    assert.equal(creationsAtCorrection, 1,
      "local candidate must fail preflight before creating its memory");
    const localMemId = (job.candidateOutcomes["local-cand"] as any).memoryId;
    const localEntityIds = await client.getMemoryEntityIds(localMemId);
    assert.equal(localEntityIds.length, 1);
    const localEntity = await client.knowledge.getEntity(localEntityIds[0]!);
    assert.deepEqual(localEntity.project_ids, [project.id]);
  });

test("merge preflights missing sibling receipts before replacement creation and preserves duplicate slots",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    saved.set(1, { ...fact, id: 1, project_ids: [7], linked_memory_ids: [],
      document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    const createdDocs: Array<{ id: number; title: string }> = [];
    let nextDocId = 80;
    const storedDocs = new Map<number, any>([
      [70, { id: 70, title: "Existing Guide", description: "d", content: "c", project_id: 7 }],
    ]);
    client.getMemoryEntityIds = async () => [];
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async listDocuments() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async linkEntityMemory() {},
      async getDocument(id: number) { return storedDocs.get(id); },
      async createDocument(input: any) {
        const doc = { ...input, id: nextDocId++ };
        createdDocs.push({ id: doc.id, title: input.title });
        storedDocs.set(doc.id, doc);
        return doc;
      },
      async updateMemory(id: number, patch: any) {
        const current = { ...saved.get(id), ...patch };
        saved.set(id, current as Memory);
        return current;
      },
    } as any;
    let memoryCreates = 0;
    const origCreate = client.create.bind(client);
    client.create = async (input) => { memoryCreates += 1; return origCreate(input); };
    client.obsolete = async (id: number) => {
      saved.set(id, { ...saved.get(id)!, is_obsolete: true });
    };

    const proposed = [
      { ...fact, id: "skipped-sib", title: "Skipped", content: "Skipped." },
      { ...fact, id: "merger", title: "Merged", content: "Merged.",
        documents: [
          { key: "guide", sourceEntryIds: ["u1"], input: {
            title: "First Guide", description: "d1", content: "c1", tags: [],
          } },
          { key: "guide", sourceEntryIds: ["u1"], input: {
            title: "Second Guide", description: "d2", content: "c2", tags: [],
          } },
        ] },
    ];
    let createsBeforeCorrection = -1;
    let correctedMerge = false;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: proposed });
        if (request.submission!.name === "submit_capture_decisions") {
          return answer(request, { decisions: [
            { candidateId: "skipped-sib", action: "skip", reason: "No write" },
            { candidateId: "merger", action: "merge", conflictingMemoryIds: [1],
              reason: "Consolidate with guide docs",
              reuse: { documents: [
                { key: "guide", candidateId: "skipped-sib", resourceKey: "guide" },
              ] } },
          ] });
        }
        if (request.submission!.name === "submit_capture_merge") {
          return answer(request, {
            title: "Merged fact", content: "Merged content.", context: "Merged context",
            keywords: ["merge"], tags: [],
          });
        }
        if (request.submission!.name === "submit_capture_correction") {
          correctedMerge = true;
          createsBeforeCorrection = memoryCreates;
          await request.readTools!.find((tool) => tool.name === "report_capture_execution_failure")!
            .execute({}, new AbortController().signal);
          // Reuse existing doc #70 for occurrence 0 only; occurrence 1 ("Second Guide") must create.
          return answer(request, {
            candidate: (request.input as any).candidate,
            decision: { action: "merge", conflictingMemoryIds: [1],
              reason: "Consolidate with guide docs",
              reuse: { documents: [{ key: "guide", id: 70 }] } },
          });
        }
        return answer(request, { reviews: [] });
      },
    } });

    const queued = await capture.enqueue(snapshot());
    await capture.checkpoint();
    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(correctedMerge, true);
    assert.equal(createsBeforeCorrection, 0,
      "missing sibling receipt must fail preflight before creating merge replacement");
    assert.deepEqual(createdDocs.map((d) => d.title), ["Second Guide"],
      "reusing occurrence 0 of a duplicate key must not collapse occurrence 1");
    const replacementId = (job.candidateOutcomes.merger as any).replacementId;
    assert.deepEqual((saved.get(replacementId)?.document_ids ?? []).slice().sort(), [70, 80]);
  });

test("legacy object-map sibling receipts satisfy dependencies after partial-write restart without false cycles",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    const linkedEntities: Array<[number, number]> = [];
    const storedDocs = new Map<number, any>();
    let nextDocId = 90;
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async listDocuments() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async getEntity(id: number) {
        return { id, name: "CRM", entity_type: "System", aka: [], tags: [], project_ids: [7] };
      },
      async linkEntityMemory(entityId: number, memoryId: number) {
        linkedEntities.push([entityId, memoryId]);
      },
      async createDocument(input: any) {
        const doc = { ...input, id: nextDocId++ };
        storedDocs.set(doc.id, doc);
        return doc;
      },
      async getDocument(id: number) { return storedDocs.get(id); },
      async updateMemory(id: number, patch: any) {
        const current = { ...saved.get(id), ...patch };
        saved.set(id, current as Memory);
        return current;
      },
    } as any;

    const candA = { ...fact, id: "cand-a", title: "A", content: "Fact A.",
      entities: [{ key: "crm", sourceEntryIds: ["u1"], input: { name: "CRM", entity_type: "System" } }],
      documents: [{ key: "doc", sourceEntryIds: ["u1"], input: {
        title: "Doc A", description: "d", content: "c", tags: [],
      } }] };
    const candB = { ...fact, id: "cand-b", title: "B", content: "Fact B.",
      entities: [{ key: "crm", sourceEntryIds: ["u1"], input: { name: "CRM", entity_type: "System" } }],
      documents: [{ key: "doc", sourceEntryIds: ["u1"], input: {
        title: "Doc B", description: "d", content: "c", tags: [],
      } }] };

    // Seed a restarted job where cand-a already created memory #1 and legacy entity map { crm: 55 },
    // then failed on its document and now reuses cand-b's doc while cand-b reuses cand-a's saved crm.
    const queued = await queue.enqueue(snapshot());
    saved.set(1, { ...candA, id: 1, project_ids: [7], linked_memory_ids: [],
      document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    await queue.checkpoint(queued.jobId, {
      extractedCandidates: [candA, candB],
      candidateOutcomes: {
        "cand-a": {
          stage: "knowledge-partial", action: "create", memoryId: 1, destinationProjectId: 7,
          creation: { status: "completed", result: { id: 1 } },
          knowledgeState: { entities: { crm: 55 }, documents: [], codeArtifacts: [],
            relationships: [], entityMemoryLinks: [], linkedMemories: [] },
          decision: { action: "create", entityMemoryKeys: ["crm"],
            reuse: { documents: [{ key: "doc", candidateId: "cand-b", resourceKey: "doc" }] } },
        },
        "cand-b": {
          stage: "decided", destinationProjectId: 7, overlaps: [],
          decision: { action: "create", entityMemoryKeys: ["crm"],
            reuse: { entities: [{ key: "crm", candidateId: "cand-a", resourceKey: "crm" }] } },
        },
      },
    });

    let correctionCalled = false;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.submission!.name === "submit_capture_correction") {
          correctionCalled = true;
          throw new Error("Unexpected false cycle correction");
        }
        return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
          candidateId: item.candidateId,
          decisions: item.memories.map((memory: Memory) => ({
            memoryId: memory.id, action: "ignore", reason: "Independent",
          })),
        })) });
      },
    } });

    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(correctionCalled, false,
      "already-saved sibling entity receipt must not trigger a false dependency cycle");
    const memB = (job.candidateOutcomes["cand-b"] as any).memoryId;
    assert.ok(linkedEntities.some(([eId, mId]) => eId === 55 && mId === memB),
      "cand-b must resolve cand-a's legacy object-map entity receipt");
    assert.deepEqual(saved.get(1)?.document_ids, [90],
      "cand-a must resume and attach cand-b's newly created document");
  });

test("merge correction after replacement creation can revise resource reuse while keeping merge targets locked",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    saved.set(1, { ...fact, id: 1, project_ids: [7], linked_memory_ids: [],
      document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    saved.set(2, { ...fact, id: 2, title: "Merged replacement", content: "Combined.",
      project_ids: [7], linked_memory_ids: [], document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    const createdDocs: string[] = [];
    const storedDocs = new Map<number, any>();
    client.getMemoryEntityIds = async () => [];
    client.obsolete = async (id: number) => {
      saved.set(id, { ...saved.get(id)!, is_obsolete: true });
    };
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async listDocuments() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async linkEntityMemory() {},
      async createDocument(input: any) {
        const doc = { ...input, id: 91 };
        createdDocs.push(input.title);
        storedDocs.set(91, doc);
        return doc;
      },
      async getDocument(id: number) { return storedDocs.get(id); },
      async updateMemory(id: number, patch: any) {
        const current = { ...saved.get(id), ...patch };
        saved.set(id, current as Memory);
        return current;
      },
    } as any;

    const merger = { ...fact, id: "merger", title: "Merged replacement", content: "Combined.",
      documents: [{ key: "guide", sourceEntryIds: ["u1"], input: {
        title: "Fresh Guide", description: "d", content: "c", tags: [],
      } }] };
    const queued = await queue.enqueue(snapshot());
    await queue.checkpoint(queued.jobId, {
      extractedCandidates: [{ ...fact, id: "skipped-sib" }, merger],
      candidateOutcomes: {
        "skipped-sib": { stage: "skipped", action: "skip", destinationProjectId: 7 },
        merger: {
          stage: "merge-created", action: "merge", replacementId: 2, memoryId: 2,
          destinationProjectId: 7,
          creation: { status: "completed", result: { id: 2 } },
          mergePlan: { candidate: merger, memories: [saved.get(1)!],
            connections: { linkedMemoryIds: [], documentIds: [], codeArtifactIds: [], entityIds: [] } },
          decision: { action: "merge", conflictingMemoryIds: [1], reason: "Keep merge locked",
            reuse: { documents: [{ key: "guide", candidateId: "skipped-sib", resourceKey: "guide" }] } },
        },
      },
    });

    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.submission!.name === "submit_capture_correction") {
          await request.readTools!.find((tool) => tool.name === "report_capture_execution_failure")!
            .execute({}, new AbortController().signal);
          // Even if the correction attempts a different action, protected merge targets/reason
          // remain locked while dropping the invalid reuse selection lets the guide be created.
          return answer(request, {
            candidate: (request.input as any).candidate,
            decision: { action: "create" },
          });
        }
        return answer(request, { reviews: [] });
      },
    } });

    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.deepEqual(createdDocs, ["Fresh Guide"]);
    assert.equal(saved.get(1)?.is_obsolete, true);
    assert.deepEqual(saved.get(2)?.document_ids, [91]);
  });

test("entity neighborhood isolates >11-term truncation when search returns zero matches",
  async (t) => {
    const { queue, client } = await fixture(t);
    let probes = 0;
    client.knowledge = {
      async searchEntities() { return []; },
      async getEntity() { probes += 1; return undefined as any; },
      async getRelationships() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
    } as any;
    const aliases = Array.from({ length: 11 }, (_, i) => `alias-${i}`);
    const proposed = {
      ...fact,
      entities: [{ key: "gw", sourceEntryIds: ["u1"], input: {
        name: "Gateway", entity_type: "System", aka: aliases,
      } }],
    };
    let observed: any;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: [proposed] });
        if (request.submission!.name === "submit_capture_decision") {
          observed = (request.input as any).neighborhood;
          return answer(request, { action: "skip", reason: "Inspection only" });
        }
        return answer(request, { reviews: [] });
      },
    } });
    const queued = await capture.enqueue(snapshot());
    await capture.checkpoint();
    assert.equal((await queue.getJob(queued.jobId))!.status, "complete");
    assert.equal(probes, 0);
    assert.deepEqual(observed.entities, []);
    assert.equal(observed.truncated, true,
      ">11 unique terms must propagate truncated=true even with zero matches");
  });

test("project scope blocks skip+enrich onto a foreign memory even when sibling entity is local",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    saved.set(99, { ...fact, id: 99, project_ids: [9], is_obsolete: false,
      linked_memory_ids: [] } as unknown as Memory);
    let entityLinks = 0;
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async createEntity(input: any) { return { ...input, id: 50, project_ids: [7] }; },
      async getEntity(id: number) {
        return { id, name: "CRM", entity_type: "System", aka: [], tags: [], project_ids: [7] };
      },
      async linkEntityMemory() { entityLinks += 1; },
    } as any;
    const proposed = [
      { ...fact, id: "local", title: "Local", content: "Local.",
        entities: [{ key: "crm", sourceEntryIds: ["u1"], input: { name: "CRM", entity_type: "System" } }] },
      { ...fact, id: "enricher", title: "Enricher", content: "Enricher.",
        entities: [{ key: "crm", sourceEntryIds: ["u1"], input: { name: "CRM", entity_type: "System" } }] },
    ];
    let correctionTriggered = false;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: proposed });
        if (request.submission!.name === "submit_capture_decisions") {
          return answer(request, { decisions: [
            { candidateId: "local", action: "create", entityMemoryKeys: ["crm"] },
            { candidateId: "enricher", action: "skip", memoryId: 99, enrich: true,
              entityMemoryKeys: ["crm"],
              reuse: { entities: [{ key: "crm", candidateId: "local", resourceKey: "crm" }] } },
          ] });
        }
        if (request.submission!.name === "submit_capture_correction") {
          correctionTriggered = true;
          await request.readTools!.find((tool) => tool.name === "report_capture_execution_failure")!
            .execute({}, new AbortController().signal);
          return answer(request, {
            candidate: (request.input as any).candidate,
            decision: { action: "skip", reason: "Abandon foreign enrichment" },
          });
        }
        return answer(request, { reviews: (request.input as any).candidates.map((item: any) => ({
          candidateId: item.candidateId,
          decisions: item.memories.map((memory: Memory) => ({
            memoryId: memory.id, action: "ignore", reason: "Independent",
          })),
        })) });
      },
    } });
    const snap = snapshot();
    snap.scope = "project";
    const queued = await capture.enqueue(snap);
    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(correctionTriggered, true);
    assert.equal(entityLinks, 1, "only the local memory may receive the entity link");
  });

test("already-saved equivalent sibling memory does not cause false dependency cycle after partial write",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    saved.set(1, { ...fact, id: 1, project_ids: [7], linked_memory_ids: [],
      document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    const storedDocs = new Map<number, any>();
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async listDocuments() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async createDocument(input: any) {
        const doc = { ...input, id: 92 };
        storedDocs.set(92, doc);
        return doc;
      },
      async getDocument(id: number) { return storedDocs.get(id); },
      async updateMemory(id: number, patch: any) {
        const current = { ...saved.get(id), ...patch };
        saved.set(id, current as Memory);
        return current;
      },
    } as any;
    const candA = { ...fact, id: "cand-a", title: "A", content: "Fact A.",
      documents: [{ key: "doc", sourceEntryIds: ["u1"], input: {
        title: "Doc A", description: "d", content: "c", tags: [],
      } }] };
    const candB = { ...fact, id: "cand-b", title: "B", content: "Fact B.",
      documents: [{ key: "doc", sourceEntryIds: ["u1"], input: {
        title: "Doc B", description: "d", content: "c", tags: [],
      } }] };
    const queued = await queue.enqueue(snapshot());
    await queue.checkpoint(queued.jobId, {
      extractedCandidates: [candA, candB],
      candidateOutcomes: {
        "cand-a": {
          stage: "knowledge-partial", action: "create", memoryId: 1, destinationProjectId: 7,
          creation: { status: "completed", result: { id: 1 } },
          knowledgeState: { entities: [], documents: [], codeArtifacts: [],
            relationships: [], entityMemoryLinks: [], linkedMemories: [] },
          decision: { action: "create",
            reuse: { documents: [{ key: "doc", candidateId: "cand-b", resourceKey: "doc" }] } },
        },
        "cand-b": {
          stage: "decided", destinationProjectId: 7, overlaps: [],
          decision: { action: "skip", enrich: true, equivalentCandidateId: "cand-a" },
        },
      },
    });
    let correctionCalled = false;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.submission!.name === "submit_capture_correction") {
          correctionCalled = true;
          throw new Error("Unexpected false cycle correction");
        }
        return answer(request, { reviews: [] });
      },
    } });
    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(correctionCalled, false);
    assert.deepEqual(saved.get(1)?.document_ids, [92]);
  });

test("merge correction after attachmentsApplied rejects adding new documents",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    saved.set(1, { ...fact, id: 1, project_ids: [7], linked_memory_ids: [],
      document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    saved.set(2, { ...fact, id: 2, title: "Merged", content: "Combined.", project_ids: [7],
      linked_memory_ids: [], document_ids: [70], code_artifact_ids: [] } as unknown as Memory);
    client.getMemoryEntityIds = async () => [];
    client.obsolete = async (id: number) => {
      saved.set(id, { ...saved.get(id)!, is_obsolete: true });
    };
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async listDocuments() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async linkEntityMemory() {},
      async getDocument(id: number) {
        return { id, title: "Existing", description: "d", content: "c", project_id: 7 };
      },
      async updateMemory(id: number, patch: any) {
        const current = { ...saved.get(id), ...patch };
        saved.set(id, current as Memory);
        return current;
      },
    } as any;
    const merger = { ...fact, id: "merger", title: "Merged", content: "Combined.",
      documents: [{ key: "guide", sourceEntryIds: ["u1"], input: {
        title: "Existing", description: "d", content: "c", tags: [],
      } }] };
    const queued = await queue.enqueue(snapshot());
    await queue.checkpoint(queued.jobId, {
      extractedCandidates: [merger],
      candidateOutcomes: {
        merger: {
          stage: "knowledge-partial", action: "merge", replacementId: 2, memoryId: 2,
          destinationProjectId: 7,
          executionFailure: "HTTP 400: relationship rejected",
          correctionCycle: { cycle: 1, attempts: 0, phase: "needs-review",
            failureKind: "correctable", failure: { error: "HTTP 400" } },
          creation: { status: "completed", result: { id: 2 } },
          knowledgeState: { entities: [], documents: [{ key: "guide", id: 70 }],
            codeArtifacts: [], relationships: [], entityMemoryLinks: [], linkedMemories: [],
            attachmentsApplied: true },
          mergePlan: { candidate: merger, memories: [saved.get(1)!],
            connections: { linkedMemoryIds: [], documentIds: [], codeArtifactIds: [], entityIds: [] } },
          decision: { action: "merge", conflictingMemoryIds: [1], reason: "Keep merge locked" },
        },
      },
    });
    let rejectedNewDoc = false;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.submission!.name === "submit_capture_correction") {
          await request.readTools!.find((tool) => tool.name === "report_capture_execution_failure")!
            .execute({}, new AbortController().signal);
          assert.throws(
            () => request.submission!.validate({
              candidate: merger,
              decision: { action: "merge", conflictingMemoryIds: [1], reason: "Keep merge locked",
                reuse: { documents: [{ key: "extra", id: 71 }] } },
            }),
            /Cannot add new documents/,
          );
          rejectedNewDoc = true;
          return answer(request, { candidate: merger,
            decision: { action: "merge", conflictingMemoryIds: [1], reason: "Keep merge locked" } });
        }
        return answer(request, { reviews: [] });
      },
    } });
    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(rejectedNewDoc, true);
    assert.equal(job.status, "complete", job.lastError);
    assert.equal(saved.get(1)?.is_obsolete, true);
  });

test("merge correction before attachmentsApplied rejects dropping receipted reuse-only document",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    saved.set(1, { ...fact, id: 1, project_ids: [7], linked_memory_ids: [],
      document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    saved.set(2, { ...fact, id: 2, title: "Merged", content: "Combined.", project_ids: [7],
      linked_memory_ids: [], document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    client.getMemoryEntityIds = async () => [];
    client.obsolete = async (id: number) => {
      saved.set(id, { ...saved.get(id)!, is_obsolete: true });
    };
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async listDocuments() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async linkEntityMemory() {},
      async getDocument(id: number) {
        return { id, title: "Existing", description: "d", content: "c", project_id: 7 };
      },
      async updateMemory(id: number, patch: any) {
        const current = { ...saved.get(id), ...patch };
        saved.set(id, current as Memory);
        return current;
      },
    } as any;
    const merger = { ...fact, id: "merger", title: "Merged", content: "Combined." };
    const queued = await queue.enqueue(snapshot());
    await queue.checkpoint(queued.jobId, {
      extractedCandidates: [merger],
      candidateOutcomes: {
        merger: {
          stage: "knowledge-partial", action: "merge", replacementId: 2, memoryId: 2,
          destinationProjectId: 7,
          executionFailure: "HTTP 400: entity rejected",
          correctionCycle: { cycle: 1, attempts: 0, phase: "needs-review",
            failureKind: "correctable", failure: { error: "HTTP 400" } },
          creation: { status: "completed", result: { id: 2 } },
          knowledgeState: { entities: [], documents: [{ key: "extra", id: 70 }],
            codeArtifacts: [], relationships: [], entityMemoryLinks: [], linkedMemories: [] },
          mergePlan: { candidate: merger, memories: [saved.get(1)!],
            connections: { linkedMemoryIds: [], documentIds: [], codeArtifactIds: [], entityIds: [] } },
          decision: { action: "merge", conflictingMemoryIds: [1], reason: "Keep merge locked",
            reuse: { documents: [{ key: "extra", id: 70 }] } },
        },
      },
    });
    let rejectedDrop = false;
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.submission!.name === "submit_capture_correction") {
          await request.readTools!.find((tool) => tool.name === "report_capture_execution_failure")!
            .execute({}, new AbortController().signal);
          assert.throws(
            () => request.submission!.validate({
              candidate: merger,
              decision: { action: "merge", conflictingMemoryIds: [1], reason: "Keep merge locked" },
            }),
            /Cannot drop already-receipted documents/,
          );
          rejectedDrop = true;
          return answer(request, {
            candidate: merger,
            decision: { action: "merge", conflictingMemoryIds: [1], reason: "Keep merge locked",
              reuse: { documents: [{ key: "extra", id: 70 }] } },
          });
        }
        return answer(request, { reviews: [] });
      },
    } });
    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(rejectedDrop, true);
    assert.equal(job.status, "complete", job.lastError);
    assert.deepEqual(saved.get(2)?.document_ids, [70]);
    assert.equal(saved.get(1)?.is_obsolete, true);
  });

test("project scope allows skip+enrich onto an active shared memory containing the destination project",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    saved.set(88, { ...fact, id: 88, project_ids: [7, 9], is_obsolete: false,
      linked_memory_ids: [] } as unknown as Memory);
    const linked: Array<[number, number]> = [];
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async createEntity(input: any) { return { ...input, id: 60, project_ids: [7] }; },
      async getEntity(id: number) {
        return { id, name: "CRM", entity_type: "System", aka: [], tags: [], project_ids: [7] };
      },
      async linkEntityMemory(entityId: number, memoryId: number) {
        linked.push([entityId, memoryId]);
      },
    } as any;
    const proposed = {
      ...fact, id: "enrich-shared",
      entities: [{ key: "crm", sourceEntryIds: ["u1"], input: { name: "CRM", entity_type: "System" } }],
    };
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.purpose === "capture") return answer(request, { candidates: [proposed] });
        if (request.submission!.name === "submit_capture_decision") {
          return answer(request, { action: "skip", memoryId: 88, enrich: true,
            entityMemoryKeys: ["crm"], reason: "Enrich shared project memory" });
        }
        return answer(request, { reviews: [] });
      },
    } });
    const snap = snapshot();
    snap.scope = "project";
    const queued = await capture.enqueue(snap);
    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    assert.deepEqual(linked, [[60, 88]]);
  });

test("unprotected skip+enrich sibling with checkpointed memoryId stays ordered before dependent sibling",
  async (t) => {
    const { queue, client, saved } = await fixture(t);
    saved.set(1, { ...fact, id: 1, project_ids: [7], linked_memory_ids: [],
      document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    saved.set(2, { ...fact, id: 2, project_ids: [7], linked_memory_ids: [],
      document_ids: [], code_artifact_ids: [] } as unknown as Memory);
    const linked: Array<[number, number]> = [];
    let nextEntityId = 61;
    let firstCandAEntityRejected = false;
    client.knowledge = {
      async searchEntities() { return []; },
      async getRelationships() { return []; },
      async linkMemories() {},
      async unlinkMemories() {},
      async createEntity(input: any) {
        if (input.name === "CRM A" && !firstCandAEntityRejected) {
          firstCandAEntityRejected = true;
          throw new ForgetfulHttpError("HTTP 400: redirect enrichment target", 400, "bad entity");
        }
        return { ...input, id: nextEntityId++, project_ids: [7] };
      },
      async getEntity(id: number) {
        return { id, name: "CRM", entity_type: "System", aka: [], tags: [], project_ids: [7] };
      },
      async linkEntityMemory(entityId: number, memoryId: number) {
        linked.push([entityId, memoryId]);
      },
    } as any;
    const candA = { ...fact, id: "cand-a",
      entities: [{ key: "crm-a", sourceEntryIds: ["u1"], input: { name: "CRM A", entity_type: "System" } }] };
    const candB = { ...fact, id: "cand-b",
      entities: [{ key: "crm-b", sourceEntryIds: ["u1"], input: { name: "CRM B", entity_type: "System" } }] };
    const queued = await queue.enqueue(snapshot());
    // Put dependent cand-b FIRST in extractedCandidates. cand-a has an unprotected checkpointed
    // memoryId=1 with NO prior executionFailure; rejection triggers during resumed execution and
    // redirects cand-a to memoryId=2 before cand-b is allowed to run.
    await queue.checkpoint(queued.jobId, {
      extractedCandidates: [candB, candA],
      candidateOutcomes: {
        "cand-b": {
          stage: "decided", destinationProjectId: 7, overlaps: [],
          decision: { action: "skip", enrich: true, equivalentCandidateId: "cand-a",
            entityMemoryKeys: ["crm-b"] },
        },
        "cand-a": {
          stage: "memory-created", action: "skip", memoryId: 1, destinationProjectId: 7,
          decision: { action: "skip", enrich: true, memoryId: 1, entityMemoryKeys: ["crm-a"] },
        },
      },
    });
    const capture = new CaptureService({ ...identity, queue, client, model: {
      async complete(request) {
        if (request.submission!.name === "submit_capture_correction") {
          await request.readTools!.find((tool) => tool.name === "report_capture_execution_failure")!
            .execute({}, new AbortController().signal);
          return answer(request, {
            candidate: candA,
            decision: { action: "skip", enrich: true, memoryId: 2, entityMemoryKeys: ["crm-a"] },
          });
        }
        return answer(request, { reviews: [] });
      },
    } });
    await capture.checkpoint();
    const job = (await queue.getJob(queued.jobId))!;
    assert.equal(job.status, "complete", job.lastError);
    // Both cand-a and cand-b must enrich redirected memory #2, never stale memory #1.
    assert.ok(linked.length === 2 && linked.every(([, memId]) => memId === 2),
      `expected both links on redirected memory 2, got ${JSON.stringify(linked)}`);
  });
