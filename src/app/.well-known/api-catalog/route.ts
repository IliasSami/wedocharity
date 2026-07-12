
export async function GET() {
  const catalog = {
    linkset: [
      {
        anchor: "https://wedocharity.com/api/piprapay",
        "service-desc": "https://wedocharity.com/docs/api-spec.json",
        "service-doc": "https://wedocharity.com/docs/api",
        status: "https://wedocharity.com/api/health"
      }
    ]
  };

  return new Response(JSON.stringify(catalog, null, 2), {
    headers: {
      "Content-Type": "application/linkset+json; charset=utf-8",
    },
  });
}
