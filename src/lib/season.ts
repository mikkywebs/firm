/**
 * Whether the site should show its (purely decorative) Christmas
 * accent. Active from 1 December through Twelfth Night (6 January),
 * so it appears each holiday season and disappears on its own the
 * rest of the year — nothing to remember to switch off.
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getUTCMonth(); // 0 = January, 11 = December
  const day = date.getUTCDate();

  if (month === 11 && day >= 1) return true;
  if (month === 0 && day <= 6) return true;
  return false;
}
