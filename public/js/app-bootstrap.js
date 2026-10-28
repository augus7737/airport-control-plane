import { requireOperatorSession } from "./auth/auth-client.js";

const session = await requireOperatorSession({ windowRef: window });

if (session !== null) {
  window.__AIRPORT_OPERATOR_SESSION__ = session;
  await import("/dist/app.bundle.js");
}
