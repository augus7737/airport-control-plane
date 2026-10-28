import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { createOperatorSessionAuth } from "../src/domain/auth/session.js";

const loginHtml = fs.readFileSync(new URL("../public/login.html", import.meta.url), "utf8");

test("public login page uses neutral branding and hides product details", () => {
  assert.match(loginHtml, /<title>系统登录<\/title>/);
  assert.match(loginHtml, /noindex, nofollow, noarchive/);
  assert.match(loginHtml, /仅供授权人员使用/);
  assert.doesNotMatch(loginHtml, /机场|节点纳管|模板下发|Control Plane|节点详情|运维终端/i);
});

test("fallback login page uses the same neutral wording", () => {
  const auth = createOperatorSessionAuth({
    env: {
      CONTROL_PLANE_AUTH_USERNAME: "admin",
      CONTROL_PLANE_AUTH_PASSWORD: "test-password",
    },
    logger: { warn() {} },
  });
  const html = auth.renderLoginPage();

  assert.match(html, /<title>系统登录<\/title>/);
  assert.match(html, /noindex, nofollow, noarchive/);
  assert.doesNotMatch(html, /机场|控制面|运营接口|Airport Control Plane/i);
});
