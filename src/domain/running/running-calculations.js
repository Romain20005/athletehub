
/**
 * Calculates the total running distance.
 * Distances are stored as BigInt hundredths of a kilometre.
 *
 * @param {Array} sessions
 * @returns {bigint}
 */
export function calculateTotalDistanceHundredths(sessions) {
  return sessions.reduce((total, session) => {
    return total + session.distanceHundredths;
  }, 0n);
}

/**
 * Calculates the running distance from Monday to Sunday
 * of the week containing the supplied date.
 *
 * @param {Array} sessions
 * @param {string} today - Date in YYYY-MM-DD format
 * @returns {bigint}
 */
export function calculateWeeklyDistanceHundredths(sessions, today) {
  if (
    typeof today !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(today)
  ) {
    throw new TypeError("Today must be a valid YYYY-MM-DD date.");
  }

  const currentDate = new Date(`${today}T00:00:00.000Z`);

  if (
    Number.isNaN(currentDate.getTime()) ||
    currentDate.toISOString().slice(0, 10) !== today
  ) {
    throw new RangeError("Today must be a valid calendar date.");
  }

  const dayOfWeek = currentDate.getUTCDay();

  // Monday = 0, Tuesday = 1, ..., Sunday = 6
  const daysSinceMonday = (dayOfWeek + 6) % 7;

  const monday = new Date(currentDate);
  monday.setUTCDate(currentDate.getUTCDate() - daysSinceMonday);

  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);

  const mondayString = monday.toISOString().slice(0, 10);
  const sundayString = sunday.toISOString().slice(0, 10);

  return sessions.reduce((total, session) => {
    if (
      session.date >= mondayString &&
      session.date <= sundayString
    ) {
      return total + session.distanceHundredths;
    }

    return total;
  }, 0n);
}
