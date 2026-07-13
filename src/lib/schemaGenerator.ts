import aboutSchema from "@/data/aboutSchema.json";

const DOMAIN = "https://wedocharity.com";

export function getCoreBlock() {
  const graph = aboutSchema["@graph"];
  const orgNode = graph.find((node: any) => node["@type"] === "Organization") as any;
  const websiteNode = graph.find((node: any) => node["@type"] === "WebSite");
  if (orgNode) {
    orgNode.hasMap = "https://www.google.com/maps?cid=36110182563957955";
  }
  return [orgNode, websiteNode];
}

// 1. Home Page Schema
export function getHomeSchema() {
  const [org, website] = getCoreBlock();
  
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/#webpage`,
    "url": `${DOMAIN}/`,
    "name": "Home - We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": `${DOMAIN}/projects/project-6/122144429300572098.webp`,
      "caption": "Winter Charity Distribution in Bangladesh"
    },
    "breadcrumb": { "@id": `${DOMAIN}/#breadcrumb` }
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      }
    ]
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb]
  };
}

// 2. About Page Schema
export function getAboutSchema() {
  const graph = aboutSchema["@graph"];
  
  // Cleanly adjust original structured-data.json nodes for /about page
  const adjustedGraph = graph.map((node: any) => {
    if (node["@type"] === "WebPage" && node["@id"] === `${DOMAIN}/#webpage`) {
      return {
        ...node,
        "@id": `${DOMAIN}/about#webpage`,
        "url": `${DOMAIN}/about`,
        "name": "About Us | We Do Charity",
        "breadcrumb": { "@id": `${DOMAIN}/about#breadcrumb` }
      };
    }
    if (node["@type"] === "BreadcrumbList" && node["@id"] === `${DOMAIN}/#breadcrumb`) {
      return {
        ...node,
        "@id": `${DOMAIN}/about#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": `${DOMAIN}/`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "About Us",
            "item": `${DOMAIN}/about`
          }
        ]
      };
    }
    return node;
  });

  return {
    "@context": "https://schema.org",
    "@graph": adjustedGraph
  };
}

// 3. Team Page Schema
export function getTeamSchema() {
  const [org, website] = getCoreBlock();
  
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/team#webpage`,
    "url": `${DOMAIN}/team`,
    "name": "Our Team | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/team#breadcrumb` }
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/team#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Our Team",
        "item": `${DOMAIN}/team`
      }
    ]
  };

  const graph = aboutSchema["@graph"];
  const founders = graph.filter((node: any) => node["@type"] === "Person");

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb, ...founders]
  };
}

// 4. Contact Page Schema
export function getContactSchema() {
  const [org, website] = getCoreBlock();
  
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
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Contact",
        "item": `${DOMAIN}/contact`
      }
    ]
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb]
  };
}

// 5. Donate Page Schema
export function getDonateSchema() {
  const [org, website] = getCoreBlock();
  
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/donate#webpage`,
    "url": `${DOMAIN}/donate`,
    "name": "Donate Now | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/donate#breadcrumb` }
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/donate#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Donate",
        "item": `${DOMAIN}/donate`
      }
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

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb, donateAction]
  };
}

// 6. Gallery Page Schema
export function getGallerySchema() {
  const [org, website] = getCoreBlock();
  
  const webpage = {
    "@type": "ImageGallery",
    "@id": `${DOMAIN}/gallery#webpage`,
    "url": `${DOMAIN}/gallery`,
    "name": "Media Gallery | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/gallery#breadcrumb` }
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/gallery#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Media Gallery",
        "item": `${DOMAIN}/gallery`
      }
    ]
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb]
  };
}

// 7. Projects Listing Page Schema
export function getProjectsListSchema(projectsList: any[]) {
  const [org, website] = getCoreBlock();
  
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
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": `${DOMAIN}/projects`
      }
    ]
  };

  const itemList = {
    "@type": "ItemList",
    "@id": `${DOMAIN}/projects#project-list`,
    "name": "Charity Projects List",
    "numberOfItems": projectsList.length,
    "itemListElement": projectsList.map((project, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "Project",
        "name": project.name,
        "url": `${DOMAIN}/projects/${project.id}`,
        "description": project.outcome || project.need || "Providing essential aid to vulnerable communities.",
        "startDate": project.date_range?.split("–")[0]?.trim() || "2024",
        "organizer": { "@id": `${DOMAIN}/#organization` }
      }
    }))
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb, itemList]
  };
}

// 8. Project Detail Page Schema
export function getProjectDetailSchema(project: any) {
  const [org, website] = getCoreBlock();
  
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/projects/${project.id}#webpage`,
    "url": `${DOMAIN}/projects/${project.id}`,
    "name": `${project.name} | We Do Charity`,
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/projects/${project.id}#breadcrumb` }
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/projects/${project.id}#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Projects",
        "item": `${DOMAIN}/projects`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": project.name,
        "item": `${DOMAIN}/projects/${project.id}`
      }
    ]
  };

  const projectNode = {
    "@type": "Project",
    "@id": `${DOMAIN}/projects/${project.id}#project`,
    "name": project.name,
    "url": `${DOMAIN}/projects/${project.id}`,
    "description": project.outcome || project.need || "Providing essential aid to vulnerable communities.",
    "startDate": project.date_range?.split("–")[0]?.trim() || "2024",
    "organizer": { "@id": `${DOMAIN}/#organization` },
    "location": {
      "@type": "Place",
      "name": project.geography || "Bangladesh"
    }
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb, projectNode]
  };
}

// 9. Privacy Policy Page Schema
export function getPrivacySchema() {
  const [org, website] = getCoreBlock();
  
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
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Privacy Policy",
        "item": `${DOMAIN}/privacy`
      }
    ]
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb]
  };
}

// 10. Terms of Service Page Schema
export function getTermsSchema() {
  const [org, website] = getCoreBlock();
  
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
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Terms of Service",
        "item": `${DOMAIN}/terms`
      }
    ]
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb]
  };
}

// 11. Refund Policy Page Schema
export function getRefundSchema() {
  const [org, website] = getCoreBlock();
  
  const webpage = {
    "@type": "WebPage",
    "@id": `${DOMAIN}/refund#webpage`,
    "url": `${DOMAIN}/refund`,
    "name": "Return & Refund Policy | We Do Charity",
    "isPartOf": { "@id": `${DOMAIN}/#website` },
    "about": { "@id": `${DOMAIN}/#organization` },
    "breadcrumb": { "@id": `${DOMAIN}/refund#breadcrumb` }
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${DOMAIN}/refund#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${DOMAIN}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Return & Refund Policy",
        "item": `${DOMAIN}/refund`
      }
    ]
  };

  return {
    "@context": "https://schema.org",
    "@graph": [org, website, webpage, breadcrumb]
  };
}
