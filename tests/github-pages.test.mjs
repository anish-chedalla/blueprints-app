import test from "node:test";
import assert from "node:assert/strict";
import { normalizeRedirectPath, redirectPathFromSearch } from "../src/lib/github-pages.ts";

test("keeps GitHub Pages deep links at the domain root", () => {
  assert.equal(normalizeRedirectPath("/grants?type=open"), "/grants?type=open");
  assert.equal(normalizeRedirectPath("/loans"), "/loans");
});

test("rejects protocol-relative and non-path redirects", () => {
  assert.equal(normalizeRedirectPath("//malicious.example/path"), null);
  assert.equal(normalizeRedirectPath("https://malicious.example"), null);
});

test("decodes the route carried by GitHub Pages 404", () => {
  assert.equal(
    redirectPathFromSearch("?redirect=%2Fgrants%3Ftype%3Dopen"),
    "/grants?type=open",
  );
});
