
import test from "node:test";
import assert from "node:assert/strict";

import { initializeSeedData } from "../../src/data/seed-data.js";
import {
  getAllRunningSessions,
  addRunningSession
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

test("initializes three demo running sessions", () => {
  const storage = createMemoryStorage();

  const result = initializeSeedData(today, storage);

  assert.deepEqual(result, {
    initialized: true,
    seeded: 3
  });

  assert.equal(getAllRunningSessions(storage).length, 3);
});

test("does not insert demo sessions twice", () => {
  const storage = createMemoryStorage();

  initializeSeedData(today, storage);
  const secondResult = initializeSeedData(today, storage);

  assert.deepEqual(secondResult, {
    initialized: false,
    seeded: 0
  });

  assert.equal(getAllRunningSessions(storage).length, 3);
});

test("preserves existing user sessions", () => {
  const storage = createMemoryStorage();

  addRunningSession(
    {
      date: "2026-12-30",
      distance: "12",
      duration: "65"
    },
    today,
    storage
  );

  const result = initializeSeedData(today, storage);

  assert.equal(result.seeded, 0);
  assert.equal(getAllRunningSessions(storage).length, 1);
});

test("returns no new sessions after initialization", () => {
  const storage = createMemoryStorage();

  initializeSeedData(today, storage);

  const sessionsBefore = getAllRunningSessions(storage);
  initializeSeedData(today, storage);
  const sessionsAfter = getAllRunningSessions(storage);

  assert.deepEqual(sessionsAfter, sessionsBefore);
});

test("creates demo sessions with dates before today", () => {
  const storage = createMemoryStorage();

  initializeSeedData(today, storage);

  const sessions = getAllRunningSessions(storage);

  for (const session of sessions) {
    assert.ok(session.date < today);
  }
});
