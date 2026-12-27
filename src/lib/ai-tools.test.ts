// Tests for the AI chat's ToolSource (ai-tools.ts), using Node's built-in test runner — no
// vitest or other test dependency added. Run with:
//   node --experimental-strip-types --test src/lib/ai-tools.test.ts
// Requires Node 22+.
import assert from "node:assert/strict";
import { test } from "node:test";
import { aiTools, isPlausibleIndianMobile, isToolError, prepareCheckupRequest, searchInfo } from "./ai-tools.ts";

test("listTools returns both tools with the expected shape", async () => {
  const tools = await aiTools.listTools();
  assert.equal(tools.length, 2);

  const searchInfoTool = tools.find((t) => t.name === "search_info");
  assert.ok(searchInfoTool, "search_info tool is listed");
  assert.equal(searchInfoTool?.annotations?.readOnlyHint, true, "search_info is marked read-only");

  const checkupTool = tools.find((t) => t.name === "prepare_checkup_request");
  assert.ok(checkupTool, "prepare_checkup_request tool is listed");
  assert.notEqual(
    checkupTool?.annotations?.readOnlyHint,
    true,
    "prepare_checkup_request must NOT be read-only, so the SDK's approval:'ask' gates it",
  );
});

test("callTool dispatches to search_info and prepare_checkup_request by name", async () => {
  const pricing = await aiTools.callTool("search_info", { topic: "pricing" });
  assert.equal(typeof pricing, "string");
  assert.ok(!isToolError(pricing as string));

  const booking = await aiTools.callTool("prepare_checkup_request", {
    name: "Riya",
    phone: "9876543210",
    businessType: "clinic-lab",
  });
  assert.equal(typeof booking, "string");
  assert.ok(!isToolError(booking as string));
});

test("callTool rejects an unknown tool name as a tool error", async () => {
  const result = await aiTools.callTool("delete_everything", {});
  assert.equal(typeof result, "string");
  assert.ok(isToolError(result as string));
});

test("search_info: every topic returns real site content, not invented text", () => {
  const topics = ["pricing", "checklist", "sectors", "faq", "credentials", "stats", "sample_report"] as const;
  for (const topic of topics) {
    const result = searchInfo({ topic });
    assert.ok(!isToolError(result), `topic "${topic}" should not error`);
    assert.ok(result.length > 0, `topic "${topic}" should return non-empty text`);
  }
});

test("search_info: pricing never states a real number, since every price in site.ts is TODO", () => {
  const result = searchInfo({ topic: "pricing" });
  assert.ok(!/₹\d/.test(result), "no priced amount should appear");
  assert.match(result, /price not yet published/);
});

test("search_info: credentials renders the not-yet-certified status instead of claiming them", () => {
  const result = searchInfo({ topic: "credentials" });
  assert.match(result, /not yet certified|not yet signed/);
});

test("search_info: unknown topic is a tool error naming the valid topics", () => {
  const result = searchInfo({ topic: "world_domination" });
  assert.ok(isToolError(result));
  assert.match(result, /topic must be one of/);
});

test("search_info: missing topic is a tool error", () => {
  const result = searchInfo({});
  assert.ok(isToolError(result));
});

test("isPlausibleIndianMobile: accepts valid 10-digit mobiles, with or without +91", () => {
  assert.equal(isPlausibleIndianMobile("9876543210"), true);
  assert.equal(isPlausibleIndianMobile("+919876543210"), true);
  assert.equal(isPlausibleIndianMobile("919876543210"), true);
  assert.equal(isPlausibleIndianMobile("98765 43210"), true);
  assert.equal(isPlausibleIndianMobile("+91 98765-43210"), true);
});

test("isPlausibleIndianMobile: rejects landlines, short numbers, and non-Indian-mobile prefixes", () => {
  assert.equal(isPlausibleIndianMobile("12345"), false, "too short");
  assert.equal(isPlausibleIndianMobile("1234567890"), false, "starts with 1, not a mobile prefix");
  assert.equal(isPlausibleIndianMobile("98765432100"), false, "11 digits, too long");
  assert.equal(isPlausibleIndianMobile("abcdefghij"), false, "not digits");
  assert.equal(isPlausibleIndianMobile(""), false, "empty");
});

test("prepare_checkup_request: happy path returns a MOCK confirmation with the given details", () => {
  const result = prepareCheckupRequest({
    name: "Riya Shah",
    phone: "98765 43210",
    businessType: "ca-law",
    email: "riya@example.com",
    staffCount: "5",
    message: "Prefer afternoons",
  });
  assert.ok(!isToolError(result));
  assert.match(result, /MOCK confirmation/);
  assert.match(result, /demo only/i);
  assert.match(result, /Riya Shah/);
  assert.match(result, /CA \/ law firm/);
  assert.match(result, /riya@example\.com/);
  assert.match(result, /Prefer afternoons/);
});

test("prepare_checkup_request: happy path with only the required fields", () => {
  const result = prepareCheckupRequest({
    name: "Dev Patel",
    phone: "9876543210",
    businessType: "other",
  });
  assert.ok(!isToolError(result));
  assert.match(result, /Dev Patel/);
  assert.doesNotMatch(result, /Email:/);
  assert.doesNotMatch(result, /Staff count:/);
  assert.doesNotMatch(result, /Message:/);
});

test("prepare_checkup_request: never calls the real lead-intake path (mock only, by construction)", () => {
  // There is no import of submitLead / leads.ts here at all — this test documents that
  // constraint so a future edit that wires one in gets caught by a reviewer or by this failing
  // to find the string below, which only a mocked response contains.
  const result = prepareCheckupRequest({ name: "Test", phone: "9876543210", businessType: "other" });
  assert.match(result, /nothing was actually sent or booked/i);
});

test("prepare_checkup_request: rejects a missing name", () => {
  const result = prepareCheckupRequest({ phone: "9876543210", businessType: "other" });
  assert.ok(isToolError(result));
  assert.match(result, /name is required/);
});

test("prepare_checkup_request: rejects a blank/whitespace-only name", () => {
  const result = prepareCheckupRequest({ name: "   ", phone: "9876543210", businessType: "other" });
  assert.ok(isToolError(result));
});

test("prepare_checkup_request: rejects a missing phone", () => {
  const result = prepareCheckupRequest({ name: "Dev", businessType: "other" });
  assert.ok(isToolError(result));
  assert.match(result, /phone must be/);
});

test("prepare_checkup_request: rejects an implausible phone number", () => {
  const result = prepareCheckupRequest({ name: "Dev", phone: "12345", businessType: "other" });
  assert.ok(isToolError(result));
  assert.match(result, /phone must be/);
});

test("prepare_checkup_request: rejects a missing businessType", () => {
  const result = prepareCheckupRequest({ name: "Dev", phone: "9876543210" });
  assert.ok(isToolError(result));
  assert.match(result, /businessType must be one of/);
});

test("prepare_checkup_request: rejects a businessType outside the enum", () => {
  const result = prepareCheckupRequest({ name: "Dev", phone: "9876543210", businessType: "bank" });
  assert.ok(isToolError(result));
  assert.match(result, /businessType must be one of/);
});

test("prepare_checkup_request: rejects non-string input types instead of throwing", () => {
  const result = prepareCheckupRequest({ name: 123, phone: 9876543210, businessType: true });
  assert.ok(isToolError(result));
});
