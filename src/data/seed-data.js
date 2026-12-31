
import { loadData, saveData } from "./storage.js";
import {
  getAllRunningSessions,
  addRunningSession
} from "./running-repository.js";

const INITIALIZED_KEY = "athletehub_seed_initialized";

/**
 * Creates an ISO date a given number of days before today.
 */
function getDateDaysAgo(today, daysAgo) {
  const date = new Date(`${today}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return date.toISOString().slice(0, 10);
}

/**
 * Initializes demo running data on the first application launch.
 * Existing user sessions are never overwritten.
 */
export function initializeSeedData(
  today,
  storage = globalThis.localStorage
) {
  const alreadyInitialized = loadData(INITIALIZED_KEY, false, storage);

  if (alreadyInitialized === true) {
    return {
      initialized: false,
      seeded: 0
    };
  }

  const existingSessions = getAllRunningSessions(storage);

  // Preserve any data that already exists.
  if (existingSessions.length > 0) {
    saveData(INITIALIZED_KEY, true, storage);

    return {
      initialized: true,
      seeded: 0
    };
  }

  const demoSessions = [
    {
      date: getDateDaysAgo(today, 1),
      distance: "5",
      duration: "28"
    },
    {
      date: getDateDaysAgo(today, 3),
      distance: "8",
      duration: "46"
    },
    {
      date: getDateDaysAgo(today, 5),
      distance: "10",
      duration: "55"
    }
  ];

  for (const session of demoSessions) {
    const result = addRunningSession(session, today, storage);

    if (!result.success) {
      throw new Error("Could not initialize running demo data.");
    }
  }

  saveData(INITIALIZED_KEY, true, storage);

  return {
    initialized: true,
    seeded: demoSessions.length
  };
}
