
import test from "node:test";
import assert from "node:assert/strict";

import {
  calculateDashboardStatistics
} from "../../src/domain/analytics/dashboard-statistics.js";

const sessions = [
  {
    id: "1",
    date: "2026-12-28",
    distanceHundredths: 1000n,
    durationTenths: 550n
  },
  {
    id: "2",
    date: "2026-12-30",
    distanceHundredths: 500n,
    durationTenths: 280n
  },
  {
    id: "3",
    date: "2026-12-26",
    distanceHundredths: 800n,
    durationTenths: 460n
  }
];

test("calculates the total number of running sessions", () => {
  const result = calculateDashboardStatistics(sessions);

  assert.equal(result.runningSessionCount, 3);
});

test("calculates total running distance", () => {
  const result = calculateDashboardStatistics(sessions);

  assert.equal(result.totalDistanceHundredths, 2300n);
});

test("calculates total running duration", () => {
  const result = calculateDashboardStatistics(sessions);

  assert.equal(result.totalDurationTenths, 1290n);
});

test("sorts recent sessions from newest to oldest", () => {
  const result = calculateDashboardStatistics(sessions);

  assert.deepEqual(
    result.recentSessions.map(session => session.id),
    ["2", "1", "3"]
  );
});

test("respects the recent sessions limit", () => {
  const result = calculateDashboardStatistics(sessions, 2);

  assert.equal(result.recentSessions.length, 2);
});

test("returns zero statistics for an empty session list", () => {
  const result = calculateDashboardStatistics([]);

  assert.equal(result.runningSessionCount, 0);
  assert.equal(result.totalDistanceHundredths, 0n);
  assert.equal(result.totalDurationTenths, 0n);
  assert.deepEqual(result.recentSessions, []);
});

test("does not modify the original sessions array", () => {
  const original = [...sessions];

  calculateDashboardStatistics(sessions);

  assert.deepEqual(sessions, original);
});

test("rejects invalid session collections", () => {
  assert.throws(
    () => calculateDashboardStatistics(null),
    TypeError
  );
});

test("rejects an invalid recent sessions limit", () => {
  assert.throws(
    () => calculateDashboardStatistics(sessions, -1),
    RangeError
  );
});
