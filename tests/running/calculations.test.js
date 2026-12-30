
import test from "node:test";
import assert from "node:assert/strict";

import {
  calculateTotalDistanceHundredths,
  calculateWeeklyDistanceHundredths
} from "../../src/domain/running/running-calculations.js";

test("calculates total distance across all sessions", () => {
  const sessions = [
    { distanceHundredths: 1000n },
    { distanceHundredths: 500n },
    { distanceHundredths: 750n }
  ];

  assert.equal(
    calculateTotalDistanceHundredths(sessions),
    2250n
  );
});

test("returns zero when there are no sessions", () => {
  assert.equal(calculateTotalDistanceHundredths([]), 0n);
});

test("calculates distance from Monday to Sunday", () => {
  const sessions = [
    { date: "2026-12-28", distanceHundredths: 1000n },
    { date: "2026-12-29", distanceHundredths: 500n },
    { date: "2026-12-30", distanceHundredths: 750n },
    { date: "2027-01-03", distanceHundredths: 1200n },
    { date: "2027-01-04", distanceHundredths: 900n }
  ];

  assert.equal(
    calculateWeeklyDistanceHundredths(sessions, "2026-12-30"),
    3450n
  );
});

test("returns zero when no sessions belong to the current week", () => {
  const sessions = [
    { date: "2026-12-20", distanceHundredths: 1000n }
  ];

  assert.equal(
    calculateWeeklyDistanceHundredths(sessions, "2026-12-30"),
    0n
  );
});

test("includes sessions on Monday and Sunday", () => {
  const sessions = [
    { date: "2026-12-28", distanceHundredths: 500n },
    { date: "2027-01-03", distanceHundredths: 700n }
  ];

  assert.equal(
    calculateWeeklyDistanceHundredths(sessions, "2026-12-30"),
    1200n
  );
});

test("rejects an invalid date argument", () => {
  assert.throws(
    () => calculateWeeklyDistanceHundredths([], "not-a-date"),
    TypeError
  );
});

test("rejects an impossible calendar date", () => {
  assert.throws(
    () => calculateWeeklyDistanceHundredths([], "2026-02-30"),
    RangeError
  );
});
