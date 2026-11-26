/**
 * Homepage Insights & Educational Videos section copy.
 */
export const insightsSectionContent = {
  id: "insights",
  videosId: "videos",
  heading: "Insights and Knowledge",
  supportingText:
    "Explore educational articles and videos covering surgical care and gastrointestinal health.",
  insightsHeading: "Latest Insights",
  videosHeading: "Educational Videos",
  emptyInsights:
    "Published articles will appear here once they are added in Sanity Studio.",
  emptyVideos:
    "Published educational videos will appear here once they are added in Sanity Studio.",
  viewAllLabel: "View all insights",
  viewAllHref: "/insights",
  viewAllVideosLabel: "View all videos",
  viewAllVideosHref: "/videos",
} as const;

export function formatPublishedDate(value?: string): string | null {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatVideoDuration(seconds?: number): string | null {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds <= 0) {
    return null;
  }

  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
