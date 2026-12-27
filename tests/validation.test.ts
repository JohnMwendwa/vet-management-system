import assert from "node:assert/strict";
import test from "node:test";

import {
  isEmployeeRole,
  isValidPassword,
  normalizeEmail,
  normalizeName,
} from "../src/helpers/validation";

test("normalizeEmail trims and lowercases valid addresses", () => {
  assert.equal(
    normalizeEmail("  Doctor@Example.COM  "),
    "doctor@example.com"
  );
});

test("normalizeEmail rejects missing and malformed addresses", () => {
  assert.equal(normalizeEmail(undefined), null);
  assert.equal(normalizeEmail("doctor@"), null);
  assert.equal(normalizeEmail("doctor.example.com"), null);
  assert.equal(normalizeEmail("doctor @example.com"), null);
});

test("normalizeName trims names and rejects invalid input", () => {
  assert.equal(normalizeName("  Jane  "), "Jane");
  assert.equal(normalizeName("   "), null);
  assert.equal(normalizeName(42), null);
});

test("password validation preserves meaningful whitespace", () => {
  assert.equal(isValidPassword("abcdefg"), true);
  assert.equal(isValidPassword("abcdefg "), true);
  assert.equal(isValidPassword("abcdef"), false);
  assert.equal(isValidPassword("       "), false);
  assert.equal(isValidPassword(undefined), false);
});

test("employee roles exclude clients", () => {
  assert.equal(isEmployeeRole("doctor"), true);
  assert.equal(isEmployeeRole("nurse"), true);
  assert.equal(isEmployeeRole("client"), false);
  assert.equal(isEmployeeRole("admin"), false);
});
