import { siteData, projects } from "@/data/siteData";
import { Project } from "@/types/project";

const DOMAIN = "https://wedocharity.com";

function parseDates(dateRange: string | undefined): { startDate: string; endDate: string } {
  const defaultStart = "2024-01-01";
  const defaultEnd = "2024-12-31";
  if (!dateRange) return { startDate: defaultStart, endDate: defaultEnd };

  // Match years (e.g. 2024, 2025, 2026)
  const years = dateRange.match(/\b(202\d)\b/g);
  if (years && years.length > 0) {
    const startYear = years[0];
    const endYear = years[1] || startYear;
    return {
      startDate: `${startYear}-01-01`,
      endDate: `${endYear}-12-31`
    };
  }
  return { startDate: defaultStart, endDate: defaultEnd };
}

export function getCoreBlock() {
  const orgNode = {
    "@type": "NGO",
    "@id": `${DOMAIN}/#organization`,
    "name": siteData.organizationName,
    "alternateName": ["We Do Charity", "WeDoCharity", "WDC Foundation"],
    "url": `${DOMAIN}/`,
    "logo": { "@id": `${DOMAIN}/#logo` },
    "image": { "@id": `${DOMAIN}/#logo` },
    "description": siteData.mission,
    "foundingDate": "2024",
    "telephone": siteData.contact.phone,
    "email": siteData.contact.email,
    "sameAs": [
      siteData.socials.facebook,
      siteData.socials.linkedin,
      siteData.socials.twitter,
      "https://www.google.com/maps?cid=36110182563957955"
    ].filter(Boolean),
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "West Shewrapara, Mirpur 271",
      "addressLocality": "Dhaka",
      "postalCode": "1216",
      "addressCountry": "BD"
    },
    "availableLanguage": ["en"],
    "areaServed": [
      { "@id": `${DOMAIN}/#place-sirajganj` },
      { "@id": `${DOMAIN}/#place-moulvibazar` },
      { "@id": `${DOMAIN}/#place-kushtia` },
      { "@id": `${DOMAIN}/#place-dhaka` }
    ],
    "founder": siteData.founders.map(f => ({
      "@id": `${DOMAIN}/#person-${f.id}`
    }))
  };

  const logoNode = {
    "@type": "ImageObject",
    "@id": `${DOMAIN}/#logo`,
    "url": `${DOMAIN}/wp-content/uploads/2025/09/WedoCharity-Web-First-Page-BW-e1756799550823.png`,
    "contentUrl": `${DOMAIN}/wp-content/uploads/2025/09/WedoCharity-Web-First-Page-BW-e1756799550823.png`
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${DOMAIN}/#website`,
    "url": `${DOMAIN}/`,
    "name": siteData.organizationName,
    "publisher": { "@id": `${DOMAIN}/#organization` },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${DOMAIN}/?s={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  const founderNodes = siteData.founders.map(f => ({
    "@type": "Person",
    "@id": `${DOMAIN}/#person-${f.id}`,
    "name": f.name,
    "jobTitle": f.title,
    "image": f.image,
    "description": f.description,
    "sameAs": Object.values(f.socials || {}).filter(Boolean),
    "worksFor": { "@id": `${DOMAIN}/#organization` }
  }));

  const placeNodes = [
    { "@type": "Place", "@id": `${DOMAIN}/#place-sirajganj`, "name": "Sirajganj, Bangladesh" },
    { "@type": "Place", "@id": `${DOMAIN}/#place-moulvibazar`, "name": "Moulvibazar, Bangladesh" },
    { "@type": "Place", "@id": `${DOMAIN}/#place-kushtia`, "name": "Kushtia, Bangladesh" },
    { "@type": "Place", "@id": `${DOMAIN}/#place-dhaka`, "name": "Dhaka, Bangladesh" }
  ];

  return [orgNode, logoNode, websiteNode, ...founderNodes, ...placeNodes];
}

export function getHomeSchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/#webpage`,
    "url": `${DOMAIN}/`,
    "name": "Home - We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "primaryImageOfPage": { "@id": `${DOMAIN}/#logo` },
    "breadcrumb": { "@id": `${DOMAIN}/#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/#breadcrumb`,
    "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` }]
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getAboutSchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "AboutPage",
    "@id": `${DOMAIN}/about#webpage`,
    "url": `${DOMAIN}/about`,
    "name": "About Us | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "mainEntity": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/about#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/about#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "About Us", "item": `${DOMAIN}/about` }
    ]
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getContactSchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "ContactPage",
    "@id": `${DOMAIN}/contact#webpage`,
    "url": `${DOMAIN}/contact`,
    "name": "Contact Us | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/contact#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/contact#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "Contact", "item": `${DOMAIN}/contact` }
    ]
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getProjectsListSchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "CollectionPage",
    "@id": `${DOMAIN}/projects#webpage`,
    "url": `${DOMAIN}/projects`,
    "name": "Charity Projects | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/projects#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/projects#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "Projects", "item": `${DOMAIN}/projects` }
    ]
  };
  const itemList = {
    "@type": "ItemList",
    "@id": `${DOMAIN}/projects#list`,
    "name": "All Charity Projects",
    "numberOfItems": projects.length,
    "itemListElement": projects.map((p, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "WebPage",
        "@id": `${DOMAIN}/projects/${p.id}#webpage`,
        "name": p.name,
        "url": `${DOMAIN}/projects/${p.id}`
      }
    }))
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb, itemList] };
}

export function getProjectDetailSchema(project: Project) {
  const core = getCoreBlock();
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/projects/${project.id}#webpage`,
    "url": `${DOMAIN}/projects/${project.id}`,
    "name": `${project.name} | We Do Charity`,
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/projects/${project.id}#event` },
    "breadcrumb": { "@id": `${DOMAIN}/projects/${project.id}#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/projects/${project.id}#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "Projects", "item": `${DOMAIN}/projects` },
      { "@type": "ListItem", "position": 3, "name": project.name, "item": `${DOMAIN}/projects/${project.id}` }
    ]
  };
  const { startDate, endDate } = parseDates(project.date_range);
  const imageUrl = project.images && project.images.length > 0
    ? (project.images[0].startsWith("http") ? project.images[0] : `${DOMAIN}${project.images[0]}`)
    : `${DOMAIN}/wedocharity_og_cover_branded.jpg`;

  const eventNode = {
    "@type": "Event",
    "@id": `${DOMAIN}/projects/${project.id}#event`,
    "name": project.name,
    "description": project.outcome || project.need || "Charity Project",
    "startDate": startDate,
    "endDate": endDate,
    "image": [imageUrl],
    "eventStatus": "https://schema.org/EventCompleted",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": project.geography,
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "BD"
      }
    },
    "organizer": { "@id": `${DOMAIN}/#organization` },
    "performer": {
      "@type": "Organization",
      "@id": `${DOMAIN}/#organization`
    },
    "offers": {
      "@type": "Offer",
      "url": `${DOMAIN}/projects/${project.id}`,
      "price": "0",
      "priceCurrency": "BDT",
      "availability": "https://schema.org/InStock"
    },
    "url": `${DOMAIN}/projects/${project.id}`
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb, eventNode] };
}


export function getGallerySchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "CollectionPage",
    "@id": `${DOMAIN}/gallery#webpage`,
    "url": `${DOMAIN}/gallery`,
    "name": "Gallery | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/gallery#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/gallery#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "Gallery", "item": `${DOMAIN}/gallery` }
    ]
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getDonateSchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/donate#webpage`,
    "url": `${DOMAIN}/donate`,
    "name": "Donate | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/donate#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/donate#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "Donate", "item": `${DOMAIN}/donate` }
    ]
  };
  const donateAction = {
    "@type": "DonateAction",
    "@id": `${DOMAIN}/donate#action`,
    "agent": { "@type": "Person", "name": "Donor" },
    "recipient": { "@id": `${DOMAIN}/#organization` },
    "price": 1000,
    "priceCurrency": "BDT",
    "instrument": ["bKash", "Nagad", "Bank Transfer"]
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb, donateAction] };
}

export function getPrivacySchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/privacy#webpage`,
    "url": `${DOMAIN}/privacy`,
    "name": "Privacy Policy | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/privacy#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/privacy#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": `${DOMAIN}/privacy` }
    ]
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getTermsSchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/terms#webpage`,
    "url": `${DOMAIN}/terms`,
    "name": "Terms of Service | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/terms#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/terms#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "Terms of Service", "item": `${DOMAIN}/terms` }
    ]
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getRefundSchema() {
  const core = getCoreBlock();
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/refund#webpage`,
    "url": `${DOMAIN}/refund`,
    "name": "Refund Policy | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/refund#breadcrumb` }
  };
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/refund#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${DOMAIN}/` },
      { "@type": "ListItem", "position": 2, "name": "Refund Policy", "item": `${DOMAIN}/refund` }
    ]
  };
  return { "@context": "https://schema.org", "@graph": [...core, webpage, breadcrumb] };
}

export function getStructuredDataSchema() {
  const core = getCoreBlock();
  
  const itemList = {
    "@type": "ItemList",
    "@id": `${DOMAIN}/projects#list`,
    "name": "All Charity Projects",
    "numberOfItems": projects.length,
    "itemListElement": projects.map((p, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "WebPage",
        "@id": `${DOMAIN}/projects/${p.id}#webpage`,
        "name": p.name,
        "url": `${DOMAIN}/projects/${p.id}`
      }
    }))
  };

  return { "@context": "https://schema.org", "@graph": [...core, itemList] };
}
