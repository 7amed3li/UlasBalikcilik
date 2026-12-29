import { platforms as initialPlatforms, reviewsList as initialReviews } from "@/data/reviewsData";

// Verified summary data from a local file; refresh daily, not per request.
export const revalidate = 86400;

export async function GET() {
  return Response.json(
    {
      platforms: initialPlatforms,
      reviews: initialReviews,
      aggregateRating: "4.8",
      totalReviewsCount: "604",
      source: "verified_summary",
      lastSynced: new Date().toISOString(),
      cached: true,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400",
      },
    }
  );
}
