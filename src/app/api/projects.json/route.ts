import { buildProjectsJsonFeed } from "@/lib/feeds";
import { getLiveProjectsCatalog } from "@/lib/github-live";

export const revalidate = 3600;

export async function GET() {
  const { projects, meta } = await getLiveProjectsCatalog();
  const payload = buildProjectsJsonFeed(projects, meta);

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
