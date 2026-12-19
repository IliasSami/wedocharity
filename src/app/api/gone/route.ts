export const dynamic = "force-static";

export async function GET() {
  return new Response("410 Gone - Legacy WordPress endpoint permanently removed.\n", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
    },
  });
}
