export async function GET() {
  const directory = {
    keys: []
  };

  return new Response(JSON.stringify(directory, null, 2), {
    headers: {
      "Content-Type": "application/http-message-signatures-directory+json; charset=utf-8",
    },
  });
}
