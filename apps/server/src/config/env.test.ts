import test from "node:test";
import assert from "node:assert/strict";

import { getAppConfig } from "./env.js";

test("getAppConfig returns defaults when env vars are unset", () => {
  const previousPort = process.env.PORT;
  const previousClientOrigin = process.env.CLIENT_ORIGIN;

  delete process.env.PORT;
  delete process.env.CLIENT_ORIGIN;

  const config = getAppConfig();

  assert.equal(config.port, 4000);
  assert.equal(config.clientOrigin, "http://localhost:5173");

  process.env.PORT = previousPort;
  process.env.CLIENT_ORIGIN = previousClientOrigin;
});

test("getAppConfig throws when port is invalid", () => {
  const previousPort = process.env.PORT;

  process.env.PORT = "0";

  assert.throws(() => getAppConfig(), /PORT must be a positive integer/);

  process.env.PORT = previousPort;
});
