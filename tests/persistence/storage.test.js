
import test from "node:test";
import assert from "node:assert/strict";

import {
  saveData,
  loadData,
  removeData
} from "../../src/data/storage.js";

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

test("saves and loads ordinary data", () => {
  const storage = createMemoryStorage();
  const sessions = [{ date: "2026-12-31", distance: 5 }];

  saveData("running", sessions, storage);

  assert.deepEqual(loadData("running", [], storage), sessions);
});

test("restores BigInt values correctly", () => {
  const storage = createMemoryStorage();
  const session = {
    distanceHundredths: 1250n,
    durationTenths: 300n
  };

  saveData("running", session, storage);

  assert.deepEqual(loadData("running", null, storage), session);
});

test("returns fallback when key does not exist", () => {
  const storage = createMemoryStorage();

  assert.deepEqual(loadData("missing", [], storage), []);
});

test("returns fallback when stored JSON is invalid", () => {
  const storage = createMemoryStorage();
  storage.setItem("running", "{invalid json");

  assert.deepEqual(loadData("running", [], storage), []);
});

test("removes stored data", () => {
  const storage = createMemoryStorage();

  saveData("running", [1, 2, 3], storage);
  removeData("running", storage);

  assert.equal(loadData("running", null, storage), null);
});

test("rejects empty storage keys", () => {
  const storage = createMemoryStorage();

  assert.throws(() => saveData("", {}, storage), TypeError);
  assert.throws(() => loadData(" ", null, storage), TypeError);
  assert.throws(() => removeData("", storage), TypeError);
});
