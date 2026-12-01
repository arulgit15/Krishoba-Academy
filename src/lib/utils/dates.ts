export type JobExpiryStatus = "open" | "closing-soon" | "expired" | "upcoming";

/**
 * Formats an ISO YYYY-MM-DD date string cleanly in Indian English locale.
 */
export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00+05:30`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

/**
 * Computes recruitment status against a reference date (defaults to current date).
 */
export function getJobStatus(
  applicationDeadline: string,
  explicitStatus?: JobExpiryStatus,
  referenceDate: Date = new Date()
): JobExpiryStatus {
  if (explicitStatus === "upcoming") return "upcoming";

  const deadline = new Date(`${applicationDeadline}T23:59:59+05:30`);
  if (Number.isNaN(deadline.getTime())) {
    return explicitStatus ?? "open";
  }

  const diffMs = deadline.getTime() - referenceDate.getTime();
  if (diffMs < 0) {
    return "expired";
  }
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays <= 7) {
    return "closing-soon";
  }
  return "open";
}

export function getJobStatusLabel(status: JobExpiryStatus): string {
  switch (status) {
    case "open":
      return "Applications Open";
    case "closing-soon":
      return "Closing Soon";
    case "expired":
      return "Application Closed";
    case "upcoming":
      return "Upcoming Notice";
  }
}
