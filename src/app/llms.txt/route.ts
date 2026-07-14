import { NextResponse } from 'next/server';
import { projects } from '@/data/siteData';

export async function GET() {
  const baseUrl = 'https://wedocharity.com';
  
  const content = `# We Do Charity

> We Do Charity is a transparent, youth-led mutual aid collective in Bangladesh. Operating since 2024 with a strict 100% donation policy, we disburse every Taka directly to beneficiaries for winter relief, local education grants, sanitary toilet construction, and home rehabilitation. Verified on-ground via operations hubs in Sirajganj, Moulvibazar, Kushtia, and Dhaka, we enforce strict recipient privacy while ensuring radical financial transparency with a live dynamic audit ledger.

## Main Navigation
- [Home](${baseUrl}/)
- [About Us](${baseUrl}/about)
- [Completed Projects](${baseUrl}/projects)
- [Media Gallery](${baseUrl}/gallery)
- [Transparency Dashboard](${baseUrl}/dashboard)
- [Contact Us](${baseUrl}/contact)

## Completed Projects
${projects.map(p => `- [${p.name}](${baseUrl}/projects/${p.id}): ${p.outcome || p.need || "Zero-overhead relief project."}`).join('\n')}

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
