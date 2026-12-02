import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { verifyPaystackSignature } from "../lib/paystack-server.ts";

const rawBody = Buffer.from('{"event":"charge.success"}');

function signature(secret, message) {
  return createHmac("sha512", secret).update(message).digest("hex");
}

function withEnvironment(values, run) {
  const previous = new Map(Object.keys(values).map((key) => [key, process.env[key]]));
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }

  try {
    run();
  } finally {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

test("verifies Paystack's keyed, timestamped signature", () => {
  const timestamp = Math.floor(Date.now() / 1000);
  const secret = "whsec_test";
  const digest = signature(secret, Buffer.concat([Buffer.from(`${timestamp}.`), rawBody]));

  withEnvironment({ PAYSTACK_WEBHOOK_SECRET: secret }, () => {
    const headers = new Headers({
      "Paystack-Signature": `t=${timestamp},v1=whk_test:${digest}`,
    });
    assert.equal(verifyPaystackSignature(rawBody, headers), true);
  });
});

test("rejects a timestamped signature outside the replay window", () => {
  const timestamp = Math.floor(Date.now() / 1000) - 301;
  const secret = "whsec_test";
  const digest = signature(secret, Buffer.concat([Buffer.from(`${timestamp}.`), rawBody]));

  withEnvironment({ PAYSTACK_WEBHOOK_SECRET: secret }, () => {
    const headers = new Headers({
      "Paystack-Signature": `t=${timestamp},v1=whk_test:${digest}`,
    });
    assert.equal(verifyPaystackSignature(rawBody, headers), false);
  });
});

test("verifies the deprecated signature with the Paystack API secret", () => {
  const secret = "sk_test_example";
  const digest = signature(secret, rawBody);

  withEnvironment({ PAYSTACK_SECRET_KEY: secret, PAYSTACK_WEBHOOK_SECRET: undefined }, () => {
    const headers = new Headers({ "X-Paystack-Signature": digest });
    assert.equal(verifyPaystackSignature(rawBody, headers), true);
  });
});
