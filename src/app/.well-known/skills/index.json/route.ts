
export async function GET() {
  const skillsIndex = {
    $schema: "https://agentskills.io/schema/v0.2.0/skills.json",
    skills: [
      {
        name: "get-transparency-ledger",
        type: "query",
        description: "Retrieve We Do Charity's complete project-by-project financial ledger.",
        url: "https://wedocharity.com/api/markdown?originalPath=/dashboard",
        sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
      },
      {
        name: "get-project-details",
        type: "query",
        description: "Retrieve description, budget, and images for a specific project by its ID.",
        url: "https://wedocharity.com/api/markdown?originalPath=/projects/project-1",
        sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
      }
    ]
  };

  return new Response(JSON.stringify(skillsIndex, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
