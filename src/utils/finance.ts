export function getMonthsElapsed(startDateStr: string): number {
  const start = new Date(startDateStr);
  // Evaluates relative to current date (e.g., July 2026 during builds)
  const now = new Date();
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) {
    months--;
  }
  return Math.max(0, months);
}

export function getOngoingDonations(startDateStr: string, monthlyAmountBdt: number = 500): number {
  return getMonthsElapsed(startDateStr) * monthlyAmountBdt;
}
