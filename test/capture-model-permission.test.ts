import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { CaptureService } from "../src/capture.ts";
import type { CaptureSnapshot, ModelRequest } from "../src/contracts.ts";
import { ApiForgetfulClient } from "../src/http.ts";
import { DurableQueueStore } from "../src/queue.ts";

/** Turns capture off during one queue write that comes after the permission check. */
async function captureTurnedOffDuring(t: TestContext, write: "history" | "charge") {
  const directory = await mkdtemp(join(tmpdir(), "capture-model-permission-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  let allowed = true;
  const queue = new DurableQueueStore({ directory, instanceId: "permission" });
  const refresh = queue.refreshCaptureHistory.bind(queue);
  queue.refreshCaptureHistory = async (...args) => {
    const result = await refresh(...args);
    if (write === "history") allowed = false;
    return result;
  };
  const checkpoint = queue.checkpoint.bind(queue) as (...args: unknown[]) => Promise<unknown>;
  queue.checkpoint = (async (...args: unknown[]) => {
    const result = await checkpoint(...args);
    const patch = args[1];
    if (write === "charge" && typeof patch === "object" && patch !== null && "callCount" in patch)
      allowed = false;
    return result;
  }) as typeof queue.checkpoint;
  const calls: string[] = [];
  const model = {
    async prepareCapture() {
      calls.push("history summary");
      return "ready" as const;
    },
    async complete(request: ModelRequest) {
      calls.push(request.submission.name);
      const response = { candidates: [] };
      request.submission.validate(response);
      return response;
    },
  };
  // An older server without published limits: no limits read comes between check and call.
  const client = new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
    fetchImpl: async () => new Response("Not Found", { status: 404 }) });
  const service = new CaptureService({ client, queue, model, instanceId: "permission",
    isEnabled: () => allowed, canReadNow: () => allowed });
  const snapshot: CaptureSnapshot = { id: "permission", instanceId: "permission",
    mode: "auto", scope: "project", policy: "", modelVersion: "test", finalEntryId: "user",
    createdAt: new Date().toISOString(),
    context: { cwd: directory, project: { id: 7, name: "Permission" },
      sessionId: "permission", branchId: "main" },
    entries: [{ id: "user", role: "user", text: "We chose port 8022 for Forgetful." }] };
  const queued = await service.enqueue(snapshot);
  await service.checkpoint();
  return { calls, status: (await queue.getJob(queued.jobId))?.status };
}

test("capture prepares no history when it is turned off while history refreshes", async (t) => {
  // Arrange / Act.
  const { calls, status } = await captureTurnedOffDuring(t, "history");

  // Assert: the history summary is a model call too.
  assert.deepEqual(calls, []);
  assert.ok(status === "pending" || status === "paused", status);
});

test("capture calls no model when it is turned off while the call is charged", async (t) => {
  // Arrange / Act.
  const { calls, status } = await captureTurnedOffDuring(t, "charge");

  // Assert: the history summary came before the charge; the extraction call did not follow it.
  assert.deepEqual(calls, ["history summary"]);
  assert.ok(status === "pending" || status === "paused", status);
});
