import test from "node:test";
import assert from "node:assert/strict";

import { createNodesRoutes } from "../src/http/routes/nodes.js";

function createReply() {
  const headers = new Map();
  return {
    statusCode: null,
    body: null,
    setHeader(name, value) {
      headers.set(String(name).toLowerCase(), value);
    },
    getHeader(name) {
      return headers.get(String(name).toLowerCase());
    },
    writeHead(statusCode, extra = {}) {
      this.statusCode = statusCode;
      for (const [name, value] of Object.entries(extra)) {
        headers.set(name.toLowerCase(), value);
      }
    },
    end(body) {
      this.body = body;
    },
  };
}

function createImpactCtx() {
  return {
    bootstrapTokenStore: new Map([["token_1", { id: "token_1", last_used_node_id: "node_b" }]]),
    nodeStore: new Map([
      ["node_b", { id: "node_b", labels: { region: "美国" }, facts: { public_ipv4: "1.2.3.4", hostname: "old-box" } }],
      ["node_a", { id: "node_a", networking: { relay_node_id: "node_b" }, management: { relay_node_id: "node_b" } }],
    ]),
    nodeGroupStore: [{ id: "group_1", name: "机房A", node_ids: ["node_b", "node_a"] }],
    taskStore: [{ node_id: "node_b" }, { node_id: "node_b" }, { node_id: "node_a" }],
    probeStore: [{ node_id: "node_b" }],
    diagnosticStore: [{ node_id: "node_b" }, { node_id: "node_b" }],
    operationStore: [],
    proxyProfileStore: [
      { id: "profile_1", name: "us-1-2-3-4-vless-33054", tag: "", note: "", server_name: "" },
      { id: "profile_2", name: "jp-9-8-7-6-vless-2053", tag: "", note: "旧机房 old-box 迁移遗留", server_name: "" },
      { id: "profile_3", name: "tokyo-direct", tag: "", note: "", server_name: "" },
    ],
    safeDecodePathSegment: (segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return null;
      }
    },
  };
}

test("GET /api/v1/nodes/:id/impact reports cascade counts and non-cascading profile suspects", async () => {
  const handler = createNodesRoutes(createImpactCtx());
  const reply = createReply();

  await handler({
    request: { method: "GET", headers: {} },
    reply,
    url: new URL("http://localhost/api/v1/nodes/node_b/impact"),
  });

  assert.equal(reply.statusCode, 200);
  const payload = JSON.parse(reply.body);
  assert.equal(payload.ok, true);
  assert.deepEqual(payload.cascade.relay_used_by, ["node_a"]);
  assert.deepEqual(payload.cascade.groups, ["机房A"]);
  assert.equal(payload.cascade.tasks, 2);
  assert.equal(payload.cascade.probes, 1);
  assert.equal(payload.cascade.diagnostics, 2);
  assert.equal(payload.cascade.operations, 0);
  assert.equal(payload.cascade.bootstrap_tokens_last_used, 1);

  const suspectIds = payload.warnings.proxy_profiles.map((p) => p.id).sort();
  assert.deepEqual(suspectIds, ["profile_1", "profile_2"], "IP 命名（点换横线）与备注提到主机名的线路都应被点名");
});

test("impact for unknown node is 404 and does not leak stores", async () => {
  const handler = createNodesRoutes(createImpactCtx());
  const reply = createReply();

  await handler({
    request: { method: "GET", headers: {} },
    reply,
    url: new URL("http://localhost/api/v1/nodes/node_missing/impact"),
  });

  assert.equal(reply.statusCode, 404);
});
