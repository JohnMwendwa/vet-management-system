import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_AUTH_REDIRECT,
  getSafeRedirectPath,
} from "../src/helpers/redirect";

const ORIGIN = "https://vet.example";

test("keeps same-origin relative destinations", () => {
  assert.equal(
    getSafeRedirectPath("/dashboard/clients?page=2#top", ORIGIN),
    "/dashboard/clients?page=2#top"
  );
  assert.equal(
    getSafeRedirectPath("https://vet.example/dashboard", ORIGIN),
    "/dashboard"
  );
});

test("rejects external, protocol-relative, and non-HTTP destinations", () => {
  assert.equal(
    getSafeRedirectPath("https://attacker.example/dashboard", ORIGIN),
    DEFAULT_AUTH_REDIRECT
  );
  assert.equal(
    getSafeRedirectPath("//attacker.example/dashboard", ORIGIN),
    DEFAULT_AUTH_REDIRECT
  );
  assert.equal(
    getSafeRedirectPath("javascript:alert(1)", ORIGIN),
    DEFAULT_AUTH_REDIRECT
  );
});

test("rejects a same-origin URL whose path starts with a double slash", () => {
  assert.equal(
    getSafeRedirectPath("https://vet.example//attacker.example", ORIGIN),
    DEFAULT_AUTH_REDIRECT
  );
});

test("falls back when no destination is supplied", () => {
  assert.equal(getSafeRedirectPath(null, ORIGIN), DEFAULT_AUTH_REDIRECT);
  assert.equal(getSafeRedirectPath("", ORIGIN), DEFAULT_AUTH_REDIRECT);
});
