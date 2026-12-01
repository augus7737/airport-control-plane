import test from "node:test";
import assert from "node:assert/strict";

import { escapeHtml } from "../public/js/shared/core-formatters.js";
import { createNodeTableCellsModule } from "../public/js/components/node-table-cells.js";

// 只测操作列与选项透传，其余单元格用最小桩件（类型对齐真实调用点）
function createCellsModule() {
  return createNodeTableCellsModule({
    escapeHtml,
    daysUntil: () => null,
    formatAccessMode: (mode) => mode,
    formatDate: () => "-",
    formatExpiryCountdown: () => "未记录",
    formatProbeCapability: () => "-",
    formatProbeLatencyBreakdown: () => "",
    formatProbeLongSummary: () => "",
    formatProbeStageCompact: () => "",
    formatProbeSummary: () => "",
    formatNodeStatusProbeSummary: () => "",
    formatProbeType: () => "",
    formatRelativeTime: () => "-",
    formatRenewal: () => "手动续费",
    formatRouteSummary: () => "直连",
    formatTraffic: () => "未记录",
    getAccessMode: () => "direct",
    getExpiryTone: () => "neutral",
    getLatestProbeForNode: () => null,
    getNodeCountry: () => "未知",
    getNodeCostSnapshot: () => null,
    getNodeDisplayName: (node) => node?.id ?? "",
    getProbeSchedulerState: () => ({ enabled: false }),
    getRouteNodes: () => [],
    nodeDetailHref: (id) => `/node.html?id=${encodeURIComponent(id)}`,
    nodeShellHref: (id) => `/shell.html?node=${encodeURIComponent(id)}`,
    renderNodeConfigurationCell: () => "",
    renderPublicIpCell: () => "",
    statusClassName: () => "badge",
    statusText: () => "状态",
  });
}

const node = { id: "node_demo_1", status: "active" };

test("节点清单允许删除时，删除项收纳在 ⋯ 菜单内且为危险动作", () => {
  const { renderNodeTableActions } = createCellsModule();
  const html = renderNodeTableActions(node, { variant: "ledger", allowDelete: true });

  assert.match(html, /<details class="node-row-menu node-table-action-menu">/);
  assert.match(html, /<button class="node-row-menu-item danger" type="button" role="menuitem" data-delete-node="node_demo_1">删除<\/button>/);
});

test("默认（未开启 allowDelete）不出现删除入口——总览预览/链路页共用同一表格不受影响", () => {
  const { renderNodeTableActions } = createCellsModule();

  assert.doesNotMatch(renderNodeTableActions(node, { variant: "preview" }), /data-delete-node/);
  assert.doesNotMatch(renderNodeTableActions(node, { variant: "ledger" }), /data-delete-node/);
});

test("nodeTable 把 allowDelete 透传到每一行操作列，未开启时整表无删除", () => {
  const { nodeTable } = createCellsModule();
  const withDelete = nodeTable([node, { ...node, id: "node_demo_2" }], {
    variant: "ledger",
    allowDelete: true,
  });
  const withoutDelete = nodeTable([node], { variant: "preview", showPlacement: false });

  assert.equal((withDelete.match(/data-delete-node/g) || []).length, 2);
  assert.doesNotMatch(withoutDelete, /data-delete-node/);
});

test("删除按钮的节点 id 做 HTML 转义，不注入标记", () => {
  const { renderNodeTableActions } = createCellsModule();
  const html = renderNodeTableActions({ id: `n"><img`, status: "active" }, { allowDelete: true });

  assert.match(html, /data-delete-node="n&quot;&gt;&lt;img"/);
  assert.doesNotMatch(html, /<img/);
});

test("节点清单页调用点显式开启 allowDelete", async () => {
  const { readFile } = await import("node:fs/promises");
  const src = await readFile(
    new URL("../public/js/pages/nodes-page.js", import.meta.url),
    "utf8",
  );

  assert.match(src, /nodeTable\(filteredNodes, \{ variant: "ledger", allowDelete: true \}\)/);
});
