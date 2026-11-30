import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { CaptureService } from "../src/capture.ts";
import type { CaptureSnapshot, ModelRequest } from "../src/contracts.ts";
import { ApiForgetfulClient } from "../src/http.ts";
import { DurableQueueStore } from "../src/queue.ts";

/** Runs one extraction against a server that publishes `limits`; returns its prompt. */
async function extractionPolicy(t: TestContext, limits: unknown): Promise<string> {
  const directory = await mkdtemp(join(tmpdir(), "capture-field-limits-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const client = new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
    fetchImpl: async (url) => {
      assert.match(String(url), /\/\.well-known$/);
      return Response.json({ schema_version: 1, limits });
    } });
  const policies: string[] = [];
  const model = { async complete(request: ModelRequest) {
    policies.push(request.policy);
    const response = { candidates: [] };
    request.submission.validate(response);
    return response;
  } };
  const queue = new DurableQueueStore({ directory, instanceId: "limits" });
  const service = new CaptureService({ client, queue, model, instanceId: "limits" });
  const snapshot: CaptureSnapshot = { id: "limits", instanceId: "limits", mode: "auto",
    scope: "project", policy: "", modelVersion: "test", finalEntryId: "user",
    createdAt: new Date().toISOString(),
    context: { cwd: directory, project: { id: 7, name: "Limits" },
      sessionId: "limits", branchId: "main" },
    entries: [{ id: "user", role: "user", text: "Nothing durable here." }] };
  const queued = await service.enqueue(snapshot);
  await service.checkpoint();
  assert.equal((await queue.getJob(queued.jobId))?.status ?? "complete", "complete");
  assert.equal(policies.length, 1);
  return policies[0]!;
}

test("capture states a published zero bound", async (t) => {
  // Arrange / Act: zero tags means only an empty tag list is valid.
  const policy = await extractionPolicy(t, { memory: { tags: { max_items: 0 } } });

  // Assert.
  assert.match(policy, /memory: tags 0 items\b/);
});

test("capture states every published field of a record type", async (t) => {
  // Arrange: more fields than the cap that commit 9d2ab63 removed.
  const fields = Object.fromEntries(Array.from({ length: 17 }, (_, index) =>
    [`field_${index + 1}`, { max_length: 100 + index }]));

  // Act.
  const policy = await extractionPolicy(t, { memory: fields });

  // Assert: the last field is stated too.
  assert.match(policy, /field_17 116\b/);
});

test("capture gives no target range for a content limit too small to have one", async (t) => {
  // Arrange / Act.
  const policy = await extractionPolicy(t, { memory: { content: { max_length: 1 } } });

  // Assert: the limit is stated; no "aim for 0-0" target.
  assert.match(policy, /memory: content 1\b/);
  assert.doesNotMatch(policy, /aim for/);
});

test("capture gives a target range below a normal content limit", async (t) => {
  // Arrange / Act.
  const policy = await extractionPolicy(t, { memory: { content: { max_length: 2000 } } });

  // Assert.
  assert.match(policy, /at most 2000 characters; aim for 1600-1800\b/);
  assert.match(policy, /Each candidate must fit the memory content limit by itself/);
});

test("capture gives no split rule when the server publishes no content limit", async (t) => {
  // Arrange / Act.
  const policy = await extractionPolicy(t, { memory: { title: { max_length: 200 } } });

  // Assert.
  assert.doesNotMatch(policy, /must fit the memory content limit/);
});
