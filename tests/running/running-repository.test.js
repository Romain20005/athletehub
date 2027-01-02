
import test from "node:test";
import assert from "node:assert/strict";

import {
  getAllRunningSessions,
  addRunningSession,
  updateRunningSession,
  deleteRunningSession
} from "../../src/data/running-repository.js";

function createMemoryStorage() {
  const data = new Map();

  return {
    setItem(key, value) {
      data.set(key, String(value));
    },
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    removeItem(key) {
      data.delete(key);
    }
  };
}

const today = "2026-12-31";

const validInput = {
  date: "2026-12-30",
  distance: "10",
  duration: "55"
};

test("returns an empty array when no sessions exist", () => {
  const storage = createMemoryStorage();

  assert.deepEqual(getAllRunningSessions(storage), []);
});

test("adds a valid running session", () => {
  const storage = createMemoryStorage();

  const result = addRunningSession(validInput, today, storage);

  assert.equal(result.success, true);
  assert.equal(result.session.date, "2026-12-30");
  assert.equal(result.session.distanceHundredths, 1000n);
  assert.equal(result.session.durationTenths, 550n);
  assert.ok(result.session.id);

  assert.equal(getAllRunningSessions(storage).length, 1);
});

test("rejects an invalid running session", () => {
  const storage = createMemoryStorage();

  const result = addRunningSession(
    { ...validInput, distance: "-5" },
    today,
    storage
  );

  assert.equal(result.success, false);
  assert.equal(getAllRunningSessions(storage).length, 0);
});

test("updates an existing running session", () => {
  const storage = createMemoryStorage();

  const added = addRunningSession(validInput, today, storage);

  const result = updateRunningSession(
    added.session.id,
    { ...validInput, distance: "15" },
    today,
    storage
  );

  assert.equal(result.success, true);
  assert.equal(result.session.distanceHundredths, 1500n);
  assert.equal(getAllRunningSessions(storage).length, 1);
});

test("does not update a session that does not exist", () => {
  const storage = createMemoryStorage();

  const result = updateRunningSession(
    "unknown-id",
    validInput,
    today,
    storage
  );

  assert.equal(result.success, false);
});

test("deletes an existing running session", () => {
  const storage = createMemoryStorage();

  const added = addRunningSession(validInput, today, storage);

  const result = deleteRunningSession(added.session.id, storage);

  assert.equal(result, true);
  assert.deepEqual(getAllRunningSessions(storage), []);
});

test("returns false when deleting a missing session", () => {
  const storage = createMemoryStorage();

  assert.equal(deleteRunningSession("unknown-id", storage), false);
});
