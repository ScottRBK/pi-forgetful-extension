import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import { afterEach, beforeEach, describe, it } from "node:test";

import {
  ApiForgetfulClient,
  ForgetfulAbortError,
  ForgetfulSchemaError,
  ForgetfulTimeoutError,
} from "../src/http.ts";

const memory = {
  id: 7,
  title: "Keep the adapter transport neutral",
  content: "Application services use the ForgetfulClient port.",
  context: "This keeps HTTP details out of recall and capture.",
  keywords: ["adapter", "transport"],
  tags: ["architecture"],
  importance: 8,
  project_ids: [3],
  is_obsolete: false,
  linked_memory_ids: [],
};

describe("ApiForgetfulClient", () => {
  let server: Server;
  let baseUrl: string;

  beforeEach(async () => {
    server = createServer(async (request, response) => {
      if (
        request.method === "POST" &&
        request.url === "/api/v1/memories/search"
      ) {
        const chunks: Buffer[] = [];
        for await (const chunk of request) chunks.push(Buffer.from(chunk));
        const body = JSON.parse(Buffer.concat(chunks).toString()) as {
          query?: string;
        };
        if (body.query === "malformed") {
          response.setHeader("content-type", "application/json");
          response.end(JSON.stringify({ primary_memories: [{}] }));
          return;
        }
        if (body.query === "redirect") {
          response.statusCode = 302;
          response.setHeader("location", "/api/v1/memories/search");
          response.end();
          return;
        }
        if (body.query === "slow") {
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
        response.setHeader("content-type", "application/json");
        response.end(
          JSON.stringify({
            query: body.query,
            primary_memories: [memory],
            linked_memories: [],
            total_count: 1,
            token_count: 10,
            truncated: false,
          }),
        );
        return;
      }
      if (
        request.method === "GET" &&
        request.url === "/api/v1/projects?repo_name=owner%2Frepo"
      ) {
        assert.equal(request.headers.authorization, "Bearer secret-token");
        response.setHeader("content-type", "application/json");
        response.end(
          JSON.stringify({
            projects: [{ id: 3, name: "forgetful", repo_name: "owner/repo" }],
            total: 1,
          }),
        );
        return;
      }
      if (request.method === "POST" && request.url === "/api/v1/memories") {
        const chunks: Buffer[] = [];
        for await (const chunk of request) chunks.push(Buffer.from(chunk));
        const body = JSON.parse(Buffer.concat(chunks).toString()) as Record<
          string,
          unknown
        >;
        assert.deepEqual(body.project_ids, [3]);
        response.statusCode = 201;
        response.setHeader("content-type", "application/json");
        response.end(JSON.stringify({ id: 8, title: body.title }));
        return;
      }
      if (request.method === "GET" && request.url === "/api/v1/memories/7") {
        response.setHeader("content-type", "application/json");
        response.end(JSON.stringify(memory));
        return;
      }
      if (request.method === "DELETE" && request.url === "/api/v1/memories/7") {
        const chunks: Buffer[] = [];
        for await (const chunk of request) chunks.push(Buffer.from(chunk));
        const body = JSON.parse(Buffer.concat(chunks).toString()) as Record<
          string,
          unknown
        >;
        assert.deepEqual(body, { reason: "changed", superseded_by: 8 });
        response.setHeader("content-type", "application/json");
        response.end(JSON.stringify({ success: true }));
        return;
      }
      response.statusCode = 404;
      response.end(JSON.stringify({ error: "not found" }));
    });
    await new Promise<void>((resolve) =>
      server.listen(0, "127.0.0.1", resolve),
    );
    const address = server.address();
    assert(address && typeof address !== "string");
    baseUrl = `http://127.0.0.1:${address.port}/api/v1`;
  });

  afterEach(async () => {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  });

  it("searches the REST endpoint and validates a memory result", async () => {
    const client = new ApiForgetfulClient({ baseUrl });
    const memories = await client.search({
      query: "adapter",
      query_context: "Recall the adapter boundary",
      strict_project_filter: false,
    });

    assert.deepEqual(memories, [memory]);
  });

  it("preserves the grouped query_memory response and sends MCP defaults", async () => {
    let body: Record<string, unknown> | undefined;
    const linked = {
      ...memory,
      id: 9,
      title: "The linked memory",
      content: "Supporting context.",
    };
    const client = new ApiForgetfulClient({
      baseUrl: "http://localhost:8020/api/v1",
      fetchImpl: async (_url, init) => {
        body = JSON.parse(String(init?.body)) as Record<string, unknown>;
        return Response.json({
          query: "grouped",
          primary_memories: [memory],
          linked_memories: [{ memory: linked, link_source_id: memory.id }],
          total_count: 2,
          token_count: 17,
          truncated: true,
        });
      },
    });

    const result = await client.queryMemory({
      query: "grouped",
      query_context: "Check grouped search results",
      strict_project_filter: false,
    });

    assert.deepEqual(body, {
      query: "grouped",
      query_context: "Check grouped search results",
      strict_project_filter: false,
      k: 3,
      include_links: 1,
      max_links_per_primary: 5,
    });
    assert.equal(result.query, "grouped");
    assert.deepEqual(result.primary_memories, [memory]);
    assert.deepEqual(result.linked_memories, [{ memory: linked, link_source_id: memory.id }]);
    assert.equal(result.total_count, 2);
    assert.equal(result.token_count, 17);
    assert.equal(result.truncated, true);

    const noLinks = await client.queryMemory({
      query: "grouped",
      query_context: "Check an explicit zero link budget",
      strict_project_filter: false,
      include_links: false,
      max_links_per_primary: 0,
    });
    assert.deepEqual(body, {
      query: "grouped",
      query_context: "Check an explicit zero link budget",
      strict_project_filter: false,
      k: 3,
      include_links: 0,
      max_links_per_primary: 0,
    });
    assert.equal(noLinks.truncated, true);

    const missingMetadata = new ApiForgetfulClient({
      baseUrl: "http://localhost:8020/api/v1",
      fetchImpl: async () => Response.json({
        query: "grouped", primary_memories: [memory], linked_memories: [],
      }),
    });
    await assert.rejects(
      missingMetadata.queryMemory({
        query: "grouped", query_context: "Require server budget metadata",
        strict_project_filter: false,
      }),
      /total_count is required/,
    );

    const flattened = await client.search({
      query: "grouped",
      query_context: "Keep automatic recall compatible",
      strict_project_filter: false,
    });
    assert.deepEqual(flattened, [memory, linked]);
  });

  it("uses bearer auth and implements project lookup, create, read, and supersede", async () => {
    const client = new ApiForgetfulClient({ baseUrl, token: "secret-token" });
    assert.deepEqual(await client.listProjects("owner/repo"), [
      {
        id: 3,
        name: "forgetful",
        repo_name: "owner/repo",
      },
    ]);
    const created = await client.create({
      title: "A memory",
      content: "Content",
      context: "Context",
      keywords: ["one"],
      tags: ["tag"],
      project_ids: [3],
    });
    assert.deepEqual(created, { id: 8 });
    assert.deepEqual(await client.get(7), memory);
    await client.supersede(7, 8, "changed");
  });

  it("fails closed on malformed responses and redirects", async () => {
    const client = new ApiForgetfulClient({ baseUrl });
    await assert.rejects(
      client.search({
        query: "malformed",
        query_context: "test",
        strict_project_filter: false,
      }),
      ForgetfulSchemaError,
    );
    await assert.rejects(
      client.search({
        query: "redirect",
        query_context: "test",
        strict_project_filter: false,
      }),
    );
  });

  it("enforces TLS for non-local endpoints and supports timeout and caller abort", async () => {
    assert.throws(
      () =>
        new ApiForgetfulClient({ baseUrl: "http://forgetful.example/api/v1" }),
      /TLS/,
    );
    assert.throws(
      () => new ApiForgetfulClient({ baseUrl: `${baseUrl}?token=leak` }),
      /query or fragment/,
    );
    const client = new ApiForgetfulClient({ baseUrl, timeoutMs: 10 });
    await assert.rejects(
      client.search({
        query: "slow",
        query_context: "test",
        strict_project_filter: false,
      }),
      ForgetfulTimeoutError,
    );
    const controller = new AbortController();
    const pending = client.search(
      { query: "slow", query_context: "test", strict_project_filter: false },
      controller.signal,
    );
    controller.abort();
    await assert.rejects(pending, ForgetfulAbortError);
  });
});

describe("project administration HTTP contract", () => {
  it("uses bearer authentication and sends only supported project fields", async () => {
    // Arrange.
    const calls: Array<{ method?: string; path: string; body: unknown }> = [];
    const client = new ApiForgetfulClient({
      baseUrl: "http://localhost:8020/api/v1",
      token: "project-test-token",
      fetchImpl: async (url, init) => {
        assert.equal(
          new Headers(init?.headers).get("authorization"),
          "Bearer project-test-token",
        );
        calls.push({
          method: init?.method,
          path: new URL(String(url)).pathname,
          body: JSON.parse(String(init?.body)),
        });
        return Response.json(
          { id: 3, name: "Project", repo_name: "owner/repo" },
          { status: init?.method === "POST" ? 201 : 200 },
        );
      },
    });
    // Act.
    await client.createProject({
      name: "Project",
      description: "Description",
      repo_name: "owner/repo",
      ...{ unexpected: "must not be sent" },
    });
    await client.linkProject(3, "owner/repo");
    // Assert.
    assert.deepEqual(calls, [
      {
        method: "POST",
        path: "/api/v1/projects",
        body: {
          name: "Project",
          description: "Description",
          repo_name: "owner/repo",
          project_type: "development",
        },
      },
      {
        method: "PUT",
        path: "/api/v1/projects/3",
        body: { repo_name: "owner/repo" },
      },
    ]);
  });

  it("rejects invalid project input without sending HTTP requests", async () => {
    // Arrange.
    let requests = 0;
    const client = new ApiForgetfulClient({
      baseUrl: "http://localhost:8020/api/v1",
      fetchImpl: async () => {
        requests++;
        return Response.json(
          { id: 3, name: "Project", repo_name: "owner/repo" },
          { status: 201 },
        );
      },
    });
    // Act / Assert.
    for (const invalid of [
      { name: " " },
      { name: "x".repeat(501) },
      { description: "" },
      { description: "x".repeat(5001) },
      { repo_name: " " },
      { repo_name: "x".repeat(256) },
    ]) {
      await assert.rejects(
        client.createProject({
          name: "Project",
          description: "Description",
          repo_name: "owner/repo",
          ...invalid,
        }),
        TypeError,
      );
    }
    await assert.rejects(client.linkProject(3, " "), TypeError);
    await assert.rejects(client.linkProject(-1, "owner/repo"), TypeError);
    assert.equal(requests, 0);
  });
});

describe("memory entity discovery", () => {
  it("reads only direct entity links from the bounded memory graph", async () => {
    // Arrange: entities on neighboring memories must not migrate to the replacement.
    const requests: string[] = [];
    const client = new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
      fetchImpl: async (url) => {
        requests.push(String(url));
        return Response.json({ center_memory_id: 87, nodes: [], edges: [
          { type: "entity_memory", source: "entity_5", target: "memory_87" },
          { type: "entity_memory", source: "memory_87", target: "entity_6" },
          { type: "entity_memory", source: "entity_5", target: "memory_87" },
          { type: "entity_memory", source: "entity_9", target: "memory_88" },
          { type: "memory_link", source: "memory_87", target: "memory_88" },
        ] });
      } });

    // Act / Assert.
    assert.deepEqual(await client.getMemoryEntityIds(87), [5, 6]);
    assert.deepEqual(requests, ["http://localhost/api/v1/graph/memory/87?depth=1"]);
  });
});

describe("memory graph validation", () => {
  it("rejects incomplete, malformed, oversized and misdirected entity discovery", async () => {
    // Arrange / Act / Assert: incomplete discovery must never silently drop old entity links.
    for (const payload of [
      { center_memory_id: 88, edges: [] },
      { center_memory_id: 87 },
      { center_memory_id: 87, edges: [null] },
      { center_memory_id: 87, edges: [{ source: "entity_1", target: "memory_87" }] },
      { center_memory_id: 87, edges: [], meta: { truncated: true } },
      { center_memory_id: 87, edges: [], meta: { has_more: true } },
      { center_memory_id: 87, edges: [
        { type: "entity_memory", source: "entity_bad", target: "memory_87" },
      ] },
      { center_memory_id: 87, edges: Array.from({ length: 101 }, (_, i) =>
        ({ type: "entity_memory", source: `entity_${i + 1}`, target: "memory_87" })) },
      { center_memory_id: 87, edges: Array(2_001).fill({ type: "memory_link",
        source: "memory_87", target: "memory_88" }) },
    ]) {
      const client = new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
        fetchImpl: async () => Response.json(payload) });
      await assert.rejects(client.getMemoryEntityIds(87), ForgetfulSchemaError);
    }
    const oversized = new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
      maxResponseBytes: 100, fetchImpl: async () => Response.json({ padding: "x".repeat(101) }) });
    await assert.rejects(oversized.getMemoryEntityIds(87), /size limit/);
  });
});

describe("field limit discovery", () => {
  function discoveryClient(limits: unknown) {
    return new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
      fetchImpl: async () => Response.json({ schema_version: 1, limits }) });
  }

  it("keeps a type named constructor as data, not as the shared Object", async () => {
    // Arrange: a server-supplied type name that is also a built-in object property.
    const client = discoveryClient({ constructor: { probe_field: { max_length: 5 } } });

    // Act.
    let limits;
    try {
      limits = await client.fieldLimits();
    } finally {
      const polluted = Object.hasOwn(Object, "probe_field");
      delete (Object as unknown as Record<string, unknown>).probe_field;
      // Assert: the shared Object constructor is untouched.
      assert.equal(polluted, false);
    }
    assert.deepEqual(limits?.["constructor"]?.["probe_field"], { max_length: 5 });
  });

  it("keeps a published zero bound", async () => {
    // Arrange / Act: zero tags allowed means only an empty list is valid.
    const limits = await discoveryClient({ memory: { tags: { max_items: 0 } } }).fieldLimits();

    // Assert.
    assert.deepEqual(limits?.memory?.tags, { max_items: 0 });
  });
});

describe("readback of server-sized fields", () => {
  // A server can raise its limits; readback must accept what the server stored.
  const long = (size: number) => "x".repeat(size);
  const strings = (count: number) => Array.from({ length: count }, (_, i) => `item-${i}`);
  const ids = (count: number) => Array.from({ length: count }, (_, i) => i + 1);
  const provenance = { source_repo: long(300), source_files: strings(150),
    source_url: `https://example.com/${long(3000)}`, encoding_version: long(80) };
  const big = { ...memory, title: long(300), content: long(3200), context: long(800),
    keywords: strings(12), tags: strings(12), linked_memory_ids: ids(1200), ...provenance };
  const entity = { id: 4, name: long(300), entity_type: "Other", custom_type: long(150),
    notes: long(5000), aka: strings(12), tags: strings(12), project_ids: ids(1200), ...provenance };
  const resource = { id: 5, title: long(600), description: long(6000), tags: strings(12),
    project_id: 3, ...provenance };
  const cases: [string, (client: ApiForgetfulClient) => Promise<unknown>, unknown][] = [
    ["memory", (client) => client.get(7), big],
    ["projects", (client) => client.listProjects(), { projects: [{ id: 3, name: long(600),
      repo_name: long(300), description: long(6000) }] }],
    ["entity", (client) => client.knowledge.getEntity(4), entity],
    ["entity memories", (client) => client.knowledge.getEntityMemories(4),
      { memories: [{ id: 7, title: long(300) }] }],
    ["relationships", (client) => client.knowledge.getRelationships(4), { relationships: [{
      id: 6, source_entity_id: 4, target_entity_id: 8, relationship_type: long(150) }] }],
    ["document", (client) => client.knowledge.getDocument(5), { ...resource,
      content: long(120_000), document_type: long(150) }],
    ["documents", (client) => client.knowledge.listDocuments(), { documents: [resource] }],
    ["code artifact", (client) => client.knowledge.getCodeArtifact(5), { ...resource,
      code: long(60_000), language: long(150) }],
    ["code artifacts", (client) => client.knowledge.listCodeArtifacts(),
      { code_artifacts: [{ ...resource, language: long(150) }] }],
    ["files", (client) => client.knowledge.listFiles(), { files: [{ id: 9,
      filename: long(600), description: long(6000), mime_type: long(300), size_bytes: 0,
      tags: strings(12), project_id: null }] }],
  ];
  for (const [name, read, payload] of cases) {
    it(`accepts a ${name} response with fields over the old built-in limits`, async () => {
      // Arrange.
      const client = new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
        fetchImpl: async () => Response.json(payload) });

      // Act / Assert: no extension-side length or count limit rejects stored data.
      await assert.doesNotReject(read(client));
    });
  }

  it("accepts the empty provenance text that a created document stores", async () => {
    // Arrange: Forgetful sets no minimum length on these provenance fields.
    const empty = { source_repo: "", source_url: "", encoding_version: "" };
    const input = { title: "Doc", description: "About", content: "Body", tags: [], ...empty };
    const client = new ApiForgetfulClient({ baseUrl: "http://localhost/api/v1",
      fetchImpl: async () => Response.json({ ...input, id: 5 }, { status: 201 }) });

    // Act.
    const created = await client.knowledge.createDocument(input);

    // Assert: a stored write is not made uncertain by its own readback.
    assert.deepEqual({ source_repo: created.source_repo, source_url: created.source_url,
      encoding_version: created.encoding_version }, empty);
  });

  it("paginates listProjects beyond the default 20-project page", async () => {
    const requested: string[] = [];
    const all = Array.from({ length: 25 }, (_, i) => ({
      id: 25 - i,
      name: `project-${25 - i}`,
      repo_name: `owner/project-${25 - i}`,
    }));
    const client = new ApiForgetfulClient({
      baseUrl: "http://localhost/api/v1",
      fetchImpl: async (url) => {
        const parsed = new URL(String(url));
        requested.push(`${parsed.pathname}${parsed.search}`);
        const limit = Number(parsed.searchParams.get("limit") ?? 20);
        const offset = Number(parsed.searchParams.get("offset") ?? 0);
        return Response.json({
          projects: all.slice(offset, offset + limit),
          total: all.length,
          limit,
          offset,
        });
      },
    });

    const projects = await client.listProjects();

    assert.equal(projects.length, 25);
    assert.ok(projects.some((p) => p.id === 2 && p.name === "project-2"));
    assert.deepEqual(requested, [
      "/api/v1/projects",
      "/api/v1/projects?limit=100&offset=20",
    ]);
  });

  it("paginates filtered listProjects and rejects incomplete or inconsistent pages", async () => {
    const requested: string[] = [];
    const filtered = Array.from({ length: 22 }, (_, i) => ({
      id: 22 - i,
      name: `repo-${22 - i}`,
      repo_name: "owner/repo",
    }));
    const okClient = new ApiForgetfulClient({
      baseUrl: "http://localhost/api/v1",
      fetchImpl: async (url) => {
        const parsed = new URL(String(url));
        requested.push(`${parsed.pathname}${parsed.search}`);
        const limit = Number(parsed.searchParams.get("limit") ?? 20);
        const offset = Number(parsed.searchParams.get("offset") ?? 0);
        return Response.json({
          projects: filtered.slice(offset, offset + limit),
          total: filtered.length,
          limit,
          offset,
        });
      },
    });
    const matched = await okClient.listProjects("owner/repo");
    assert.equal(matched.length, 22);
    assert.deepEqual(requested, [
      "/api/v1/projects?repo_name=owner%2Frepo",
      "/api/v1/projects?repo_name=owner%2Frepo&limit=100&offset=20",
    ]);

    const badCases: Array<[string, (offset: number) => unknown]> = [
      ["duplicate on page 1", () => ({ projects: [{ id: 1, name: "a" }, { id: 1, name: "b" }], total: 2 })],
      ["duplicate across pages", (offset) => offset === 0
        ? { projects: [{ id: 1, name: "a" }], total: 2, offset: 0 }
        : { projects: [{ id: 1, name: "a" }], total: 2, offset: 1 }],
      ["stalled empty page", (offset) => offset === 0
        ? { projects: [{ id: 1, name: "a" }], total: 2, offset: 0 }
        : { projects: [], total: 2, offset: 1 }],
      ["changed total on page 2", (offset) => offset === 0
        ? { projects: [{ id: 1, name: "a" }], total: 2, offset: 0 }
        : { projects: [{ id: 2, name: "b" }], total: 3, offset: 1 }],
      ["mismatched offset on page 2", (offset) => offset === 0
        ? { projects: [{ id: 1, name: "a" }], total: 2, offset: 0 }
        : { projects: [{ id: 2, name: "b" }], total: 2, offset: 0 }],
      ["page cap exhaustion", (offset) => ({
        projects: [{ id: offset + 1, name: `p-${offset + 1}` }],
        total: 60,
        offset,
      })],
    ];
    for (const [label, reply] of badCases) {
      const client = new ApiForgetfulClient({
        baseUrl: "http://localhost/api/v1",
        fetchImpl: async (url) => {
          const offset = Number(new URL(String(url)).searchParams.get("offset") ?? 0);
          return Response.json(reply(offset));
        },
      });
      await assert.rejects(() => client.listProjects(), ForgetfulSchemaError, label);
    }
  });
});
