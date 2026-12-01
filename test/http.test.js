import { PassThrough } from "node:stream";
import test from "node:test";
import assert from "node:assert/strict";

import { jsonResponse, readJsonBody } from "../src/utils/http.js";

test("readJsonBody rejects oversized request bodies with statusCode 413", async () => {
  const request = new PassThrough();
  const bodyPromise = readJsonBody(request);

  request.end(Buffer.alloc(1024 * 1024 + 1, "a"));

  await assert.rejects(bodyPromise, (error) => {
    assert.equal(error.message, "request body too large");
    assert.equal(error.statusCode, 413);
    return true;
  });
});

test("jsonResponse maps request body limit errors to HTTP 413", () => {
  const reply = {
    statusCode: null,
    headers: null,
    body: null,
    writeHead(statusCode, headers) {
      this.statusCode = statusCode;
      this.headers = headers;
    },
    end(body) {
      this.body = body;
    },
  };

  jsonResponse(reply, 400, {
    error: "bad_request",
    message: "request body too large",
  });

  assert.equal(reply.statusCode, 413);
  assert.deepEqual(JSON.parse(reply.body), {
    error: "payload_too_large",
    message: "request body too large",
  });
});

function createHeaderReply(acceptEncoding) {
  return {
    statusCode: null,
    headers: null,
    body: null,
    req: acceptEncoding === null ? undefined : { headers: { "accept-encoding": acceptEncoding } },
    writeHead(statusCode, headers) {
      this.statusCode = statusCode;
      this.headers = headers;
    },
    end(body) {
      this.body = body;
    },
  };
}

test("jsonResponse gzips large JSON bodies when the client accepts gzip (perf batch)", async () => {
  const { gunzipSync } = await import("node:zlib");
  const reply = createHeaderReply("gzip, deflate, br");
  const payload = {
    items: Array.from({ length: 200 }, (_, index) => ({
      id: `probe-${index}`,
      note: "探测记录载荷 ".repeat(24),
    })),
  };

  jsonResponse(reply, 200, payload);

  assert.equal(reply.statusCode, 200);
  assert.equal(reply.headers["content-encoding"], "gzip");
  assert.equal(reply.headers.vary, "Accept-Encoding");
  const decoded = JSON.parse(gunzipSync(reply.body).toString("utf8"));
  assert.equal(decoded.items.length, 200);
});

test("jsonResponse stays plain for small bodies and non-gzip clients", () => {
  const small = createHeaderReply("gzip");
  jsonResponse(small, 200, { ok: true });
  assert.equal(small.headers["content-encoding"], undefined);
  assert.deepEqual(JSON.parse(small.body), { ok: true });

  const plainClient = createHeaderReply("identity");
  jsonResponse(plainClient, 200, { items: Array.from({ length: 300 }, () => "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx") });
  assert.equal(plainClient.headers["content-encoding"], undefined);
});
