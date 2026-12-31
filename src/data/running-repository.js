
import { saveData, loadData } from "./storage.js";
import { validateRunningSession } from "../domain/running/running-validation.js";

const STORAGE_KEY = "athletehub_running_sessions";

/**
 * Generates a unique ID for a running session.
 */
function generateId() {
  return globalThis.crypto.randomUUID();
}

/**
 * Retrieves all running sessions.
 */
export function getAllRunningSessions(storage = globalThis.localStorage) {
  return loadData(STORAGE_KEY, [], storage);
}

/**
 * Adds a new running session after validation.
 */
export function addRunningSession(
  input,
  today,
  storage = globalThis.localStorage
) {
  const validation = validateRunningSession(input, today);

  if (!validation.valid) {
    return {
      success: false,
      errors: validation.errors
    };
  }

  const sessions = getAllRunningSessions(storage);

  const newSession = {
    id: generateId(),
    date: validation.values.date,
    distanceHundredths: validation.values.distanceHundredths,
    durationTenths: validation.values.durationTenths
  };

  sessions.push(newSession);
  saveData(STORAGE_KEY, sessions, storage);

  return {
    success: true,
    session: newSession
  };
}

/**
 * Updates an existing running session.
 */
export function updateRunningSession(
  id,
  input,
  today,
  storage = globalThis.localStorage
) {
  const sessions = getAllRunningSessions(storage);
  const index = sessions.findIndex(session => session.id === id);

  if (index === -1) {
    return {
      success: false,
      errors: { id: "Running session not found." }
    };
  }

  const validation = validateRunningSession(input, today);

  if (!validation.valid) {
    return {
      success: false,
      errors: validation.errors
    };
  }

  const updatedSession = {
    id,
    date: validation.values.date,
    distanceHundredths: validation.values.distanceHundredths,
    durationTenths: validation.values.durationTenths
  };

  sessions[index] = updatedSession;
  saveData(STORAGE_KEY, sessions, storage);

  return {
    success: true,
    session: updatedSession
  };
}

/**
 * Deletes an existing running session.
 */
export function deleteRunningSession(
  id,
  storage = globalThis.localStorage
) {
  const sessions = getAllRunningSessions(storage);
  const filteredSessions = sessions.filter(session => session.id !== id);

  if (filteredSessions.length === sessions.length) {
    return false;
  }

  saveData(STORAGE_KEY, filteredSessions, storage);

  return true;
}
