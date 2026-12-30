import test from "node:test";
import assert from "node:assert/strict";

import {
  getDailyQuoteIndexForKey,
  getKolkataDateKey,
  getMsUntilNextKolkataMidnight,
  shiftKolkataDateKey,
} from "../src/utils/dailyQuote.js";
import { validateContactForm } from "../src/services/contact.js";
import { quotes } from "../src/data/quotes.js";

test("getKolkataDateKey formats dates in Asia/Kolkata (UTC+05:30)", () => {
  // 2026-12-30 19:00:00Z is 2026-12-31 00:30:00 IST
  const utcEvening = new Date("2026-12-30T19:00:00.000Z");
  assert.equal(getKolkataDateKey(utcEvening), "2026-12-31");
});

test("shiftKolkataDateKey shifts calendar dates cleanly across month/year boundaries", () => {
  assert.equal(shiftKolkataDateKey("2026-12-31", 1), "2027-01-01");
  assert.equal(shiftKolkataDateKey("2027-01-01", -1), "2026-12-31");
});

test("getDailyQuoteIndexForKey is deterministic and avoids consecutive-day repeats", () => {
  const keyA = "2026-12-30";
  const keyB = shiftKolkataDateKey(keyA, 1);

  const idxA1 = getDailyQuoteIndexForKey(keyA);
  const idxA2 = getDailyQuoteIndexForKey(keyA);
  const idxB = getDailyQuoteIndexForKey(keyB);

  assert.equal(idxA1, idxA2);
  assert.ok(idxA1 >= 0 && idxA1 < quotes.length);
  if (quotes.length > 1) {
    assert.notEqual(idxA1, idxB);
  }
});

test("getMsUntilNextKolkataMidnight returns a positive duration within 24 hours + buffer", () => {
  const ms = getMsUntilNextKolkataMidnight(new Date("2026-12-30T12:00:00.000Z"));
  assert.ok(ms > 1000 && ms <= 86_410_000);
});

test("validateContactForm validates fields, sanitizes control chars, and catches honeypot bots", () => {
  const botRes = validateContactForm({
    name: "Bot",
    email: "bot@example.com",
    message: "Hello from a bot",
    botcheck: "filled",
  });
  assert.equal(botRes.isValid, false);
  assert.equal(botRes.isBot, true);

  const badEmail = validateContactForm({
    name: "Aryan",
    email: "not-an-email",
    message: "Testing valid message length",
    botcheck: "",
  });
  assert.equal(badEmail.isValid, false);

  const good = validateContactForm({
    name: "  Alex\u0000Chen ",
    email: "alex@example.com",
    message: "Interested in collaborating on a project.",
    botcheck: "",
  });
  assert.equal(good.isValid, true);
  assert.equal(good.sanitized.name, "Alex Chen");
});
