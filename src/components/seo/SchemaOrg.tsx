import { siteData } from "@/data/siteData";

export default function SchemaOrg() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": siteData.name,
    "alternateName": siteData.shortName,
    "url": "https://wedocharity.com",
    "logo": "https://wedocharity.com/wp-content/uploads/2025/09/WedoCharity-Web-First-Page-BW-e1756799550823.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": siteData.phone,
      "contactType": "customer service",
      "email": siteData.email,
      "areaServed": "BD",
      "availableLanguage": ["English", "Bengali"]
    },
    "sameAs": [
      siteData.socials.facebook,
      siteData.socials.linkedin,
      siteData.socials.twitter
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}
