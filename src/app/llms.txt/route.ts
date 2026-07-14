import { NextResponse } from 'next/server';
import { getProjects, getConfig } from '@/lib/contentParser';

export async function GET() {
  const baseUrl = 'https://wedocharity.com';
  const config = getConfig();
  const projects = getProjects();
  
  const content = `# ${config.organizationName || 'We Do Charity'}

> ${config.mission}

## Main Navigation
- [Home](${baseUrl}/)
- [About Us](${baseUrl}/about)
- [Completed Projects](${baseUrl}/projects)
- [Media Gallery](${baseUrl}/gallery)
- [Transparency Dashboard](${baseUrl}/dashboard)
- [Contact Us](${baseUrl}/contact)

## Completed Projects
${projects.map((p: any) => `- [${p.name}](${baseUrl}/projects/${p.id}): ${p.outcome || p.need || "Zero-overhead relief project."}`).join('\n')}

## Legal
- [Privacy Policy](${baseUrl}/privacy)
- [Terms of Service](${baseUrl}/terms)
- [Return & Refund Policy](${baseUrl}/refund)
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
