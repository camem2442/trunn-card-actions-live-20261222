"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { slugify } = require("../src/slug");

test("slugify trims and lowercases words", () => {
  assert.equal(slugify("  Hello World  "), "hello-world");
});
