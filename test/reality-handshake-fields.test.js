import test from "node:test";
import assert from "node:assert/strict";

import { buildSingBoxConfig } from "../src/domain/releases/sing-box.js";

// 2026-12-03 jp vless-reality 首次发布实测：模板 handshake 里的 port 键泄漏进
// sing-box 配置，1.13.19 check 报 unknown field "port"，整次发布失败。
test("Reality handshake renders only sing-box legal fields (server/server_port)", () => {
  const profile = {
    id: "profile_reality_test",
    name: "jp-reality",
    protocol: "vless",
    listen_port: 33054,
    security: "reality",
    reality_enabled: true,
    server_name: "www.cloudflare.com",
    template: {
      reality: {
        handshake: { server: "www.cloudflare.com", port: 8443, server_port: 8443 },
        short_id: "599c0d59",
        private_key_path: "/etc/sing-box/reality.key",
      },
    },
  };

  const result = buildSingBoxConfig(
    { id: "release_handshake_test" },
    {
      profile,
      accessUsers: [
        {
          id: "user_1",
          name: "JP user",
          protocol: "vless",
          status: "active",
          credential: { uuid: "7d0a5a0e-0000-4000-8000-000000000001" },
        },
      ],
    },
  );

  const handshake = result.config.inbounds[0].tls.reality.handshake;
  assert.equal(handshake.server, "www.cloudflare.com");
  assert.equal(handshake.server_port, 8443, "server_port 是 sing-box 合法字段，须保留");
  assert.equal("port" in handshake, false, "脏 port 字段不得泄漏进 sing-box 配置");
});
