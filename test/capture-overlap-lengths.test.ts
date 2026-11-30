import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { CaptureService, type CaptureCandidate } from "../src/capture.ts";
import type { CaptureSnapshot, ModelRequest } from "../src/contracts.ts";
import { ApiForgetfulClient } from "../src/http.ts";
import { DurableQueueStore } from "../src/queue.ts";

const project = { id: 7, name: "Lengths", repo_name: "test/lengths" };
// Forgetful counts code points: each emoji is 1 character, not 2 UTF-16 units. The model sees
// the email address redacted, but the stored memory still contains it.
const existing = { id: 11, title: "Release rule", content: "😀😀 mail ops@example.com",
  context: "Ops", keywords: ["release"], tags: [], importance: 7, project_ids: [project.id],
  is_obsolete: false };
const EXISTING_LENGTH = 23;
const CANDIDATE_LENGTH = 8;
const LIMITS = { memory: { content: { max_length: 2000 } } };

function candidate(index: number): CaptureCandidate {
  return { id: `claim-${index}`, title: `Release rule ${index}`, content: `😀 rule ${index}`,
    context: "User decision", keywords: ["release"], tags: [], sourceEntryIds: ["user"],
    evidenceType: "userDecision" };
}

interface Options { count: number; limits?: unknown; maxModelCalls?: number }

/** Runs capture to completion; returns each overlap decision request and its pass number. */
async function decisions(t: TestContext, { count, limits = LIMITS, maxModelCalls }: Options) {
  const directory = await mkdtemp(join(tmpdir(), "capture-overlap-lengths-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  let pass = 0;
  const searches: number[] = [];
  const client = new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
    fetchImpl: async (url, init) => {
      const path = new URL(String(url)).pathname;
      if (path.endsWith("/.well-known")) return Response.json({ schema_version: 1, limits });
      if (path.endsWith("/projects") && init?.method === "GET")
        return Response.json({ projects: [project] });
      if (path.endsWith("/memories/search") && init?.method === "POST") {
        searches.push(pass);
        return Response.json({ primary_memories: [existing] });
      }
      throw new Error(`Unexpected Forgetful request: ${init?.method} ${path}`);
    } });
  const candidates = Array.from({ length: count }, (_, index) => candidate(index));
  const requests: Array<{ pass: number; input: any; policy: string }> = [];
  const model = { async complete(request: ModelRequest) {
    const name = request.submission.name;
    let response: unknown;
    if (request.purpose === "capture") response = { candidates };
    else if (name === "submit_capture_decision") {
      requests.push({ pass, input: request.input, policy: request.policy });
      response = { action: "skip", reason: "Already known." };
    } else if (name === "submit_capture_decisions") {
      requests.push({ pass, input: request.input, policy: request.policy });
      response = { decisions: candidates.map((item) =>
        ({ candidateId: item.id, action: "skip", reason: "Already known." })) };
    } else assert.fail(`Unexpected model task: ${name}`);
    request.submission.validate(response);
    return response;
  } };
  const queue = new DurableQueueStore({ directory, instanceId: "lengths" });
  const service = new CaptureService({ client, queue, model, instanceId: "lengths",
    maxModelCalls });
  const snapshot: CaptureSnapshot = { id: "lengths", instanceId: "lengths", mode: "auto",
    scope: "project", policy: "", modelVersion: "test", finalEntryId: "user",
    createdAt: new Date().toISOString(),
    context: { cwd: directory, project, sessionId: "lengths", branchId: "main" },
    entries: [{ id: "user", role: "user", text: "Tag every release." }] };
  const queued = await service.enqueue(snapshot);
  let job;
  do {
    pass++;
    assert.deepEqual((await service.checkpoint()).errors, []);
    job = await queue.getJob(queued.jobId);
  } while (job && job.status === "pending" && pass < 5);
  assert.equal(job?.status ?? "complete", "complete", job?.lastError);
  return { requests, searches };
}

test("an overlap decision states each content length and the limit to fit", async (t) => {
  // Arrange / Act.
  const { requests: [{ input, policy }] } = await decisions(t, { count: 1 });

  // Assert: the model cannot count characters, so it gets each length to judge a merge.
  assert.equal(input.overlaps[0].content_length, EXISTING_LENGTH);
  assert.equal(input.candidate.content_length, CANDIDATE_LENGTH);
  assert.match(policy, /content_length is the content length/);
  assert.match(policy, /Length check before every merge[^.]*\. A sum of at most 2000 can fit/);
  // The check comes before the merge guidance; a decision gets no full field-limit list.
  assert.ok(policy.indexOf("Length check") < policy.indexOf("Maintain useful knowledge"));
  assert.doesNotMatch(policy, /field limits/i);
});

test("a batched overlap decision states each content length and the limit to fit",
  async (t) => {
    // Arrange / Act.
    const { requests: [{ input, policy }] } = await decisions(t, { count: 2 });

    // Assert.
    assert.equal(input.candidates.length, 2);
    for (const [index, item] of input.candidates.entries()) {
      assert.equal(item.overlaps[0].content_length, EXISTING_LENGTH);
      assert.equal(item.candidate.content_length, CANDIDATE_LENGTH);
      assert.equal(input.siblings[index].content_length, CANDIDATE_LENGTH);
    }
    assert.match(policy, /content_length is the content length/);
    assert.match(policy, /A sum of at most 2000 can fit/);
  });

test("a resumed overlap decision states the stored length, not the redacted length",
  async (t) => {
    // Arrange / Act: one model call per pass, so the decision runs in a later pass than the
    // search and reads the saved, redacted overlap.
    const { requests: [request], searches } = await decisions(t,
      { count: 1, maxModelCalls: 0 });

    // Assert.
    assert.deepEqual(searches, [1]);
    assert.equal(request?.pass, 2);
    assert.equal(request.input.overlaps[0].content_length, EXISTING_LENGTH);
  });

test("an overlap decision has no fit rule when the server publishes no content limit",
  async (t) => {
    // Arrange / Act.
    const { requests: [{ input, policy }] } = await decisions(t, { count: 1, limits: {} });

    // Assert: the lengths remain; the prompt states no number of its own.
    assert.equal(input.overlaps[0].content_length, EXISTING_LENGTH);
    assert.doesNotMatch(policy, /Length check/);
  });
