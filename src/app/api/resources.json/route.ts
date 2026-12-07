import { buildResourcesJsonFeed } from "@/lib/feeds";
import { getPublishedResources } from "@/lib/seo-resources";

export const revalidate = 3600;

export async function GET() {
  const payload = buildResourcesJsonFeed(getPublishedResources());

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
