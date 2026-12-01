import test from "node:test";
import assert from "node:assert/strict";

import { daysUntil } from "../public/js/shared/core-formatters.js";
import { createNodesPageModule } from "../public/js/pages/nodes-page.js";

// 只测 applyNodeFilters 的状态维度（会审 P0：台账此前筛不出降级/失败）
function createModule(filters) {
  return createNodesPageModule({
    appState: { filters },
    daysUntil,
    documentRef: { getElementById: () => null },
    getAccessMode: (node) => node?.management?.access_mode || "direct",
    nodeTable: () => "",
    page: "nodes",
    pageMeta: { nodes: { title: "节点清单" } },
    renderCurrentContent: () => {},
  });
}

const baseFilters = {
  query: "",
  status: "all",
  provider: "",
  region: "",
  renewal: "all",
  expiry: "all",
  source: "all",
  accessMode: "all",
};

const nodes = [
  { id: "a", status: "active", labels: {}, commercial: {} },
  { id: "b", status: "degraded", labels: {}, commercial: {} },
  { id: "c", status: "failed", labels: {}, commercial: {} },
  { id: "d", status: "new", labels: {}, commercial: {} },
];

test("默认不筛状态时全部通过", () => {
  const { applyNodeFilters } = createModule({ ...baseFilters });
  assert.equal(applyNodeFilters(nodes).length, 4);
});

test("状态筛选只留匹配项（降级排障主路径）", () => {
  const { applyNodeFilters } = createModule({ ...baseFilters, status: "degraded" });
  assert.deepEqual(applyNodeFilters(nodes).map((n) => n.id), ["b"]);

  const failed = createModule({ ...baseFilters, status: "failed" });
  assert.deepEqual(failed.applyNodeFilters(nodes).map((n) => n.id), ["c"]);
});

test("缺省 status 的节点按 new 归类", () => {
  const { applyNodeFilters } = createModule({ ...baseFilters, status: "new" });
  assert.deepEqual(applyNodeFilters(nodes).map((n) => n.id), ["d"]);
});

test("状态筛选与其他谓词组合（状态×到期）", () => {
  const soon = {
    id: "e",
    status: "degraded",
    labels: {},
    commercial: { expires_at: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10) },
  };
  const { applyNodeFilters } = createModule({ ...baseFilters, status: "degraded", expiry: "7" });
  assert.deepEqual(applyNodeFilters([...nodes, soon]).map((n) => n.id), ["e"]);
});
