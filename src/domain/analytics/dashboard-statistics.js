
/**
 * Calculates dashboard statistics from running sessions.
 *
 * @param {Array} sessions
 * @param {number} recentLimit
 * @returns {Object}
 */
export function calculateDashboardStatistics(
  sessions,
  recentLimit = 5
) {
  if (!Array.isArray(sessions)) {
    throw new TypeError("Sessions must be an array.");
  }

  if (!Number.isInteger(recentLimit) || recentLimit < 0) {
    throw new RangeError("Recent limit must be a non-negative integer.");
  }

  const totalDistanceHundredths = sessions.reduce(
    (total, session) => total + session.distanceHundredths,
    0n
  );

  const totalDurationTenths = sessions.reduce(
    (total, session) => total + session.durationTenths,
    0n
  );

  const recentSessions = [...sessions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, recentLimit);

  return {
    runningSessionCount: sessions.length,
    totalDistanceHundredths,
    totalDurationTenths,
    recentSessions
  };
}
