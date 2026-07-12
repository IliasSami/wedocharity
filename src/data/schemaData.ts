export const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://wedocharity.com/#organization",
      "name": "We Do Charity Foundation",
      "legalName": "We Do Charity Foundation",
      "alternateName": ["We Do Charity", "WeDoCharity", "WDC Foundation"],
      "url": "https://wedocharity.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://wedocharity.com/wp-content/uploads/2025/09/WedoCharity-Web-First-Page-BW-e1756799550823.png",
        "contentUrl": "https://wedocharity.com/wp-content/uploads/2025/09/WedoCharity-Web-First-Page-BW-e1756799550823.png",
        "caption": "We Do Charity Foundation Logo",
        "width": 500,
        "height": 500
      },
      "description": "A youth-led, non-profit organization in Bangladesh focused on Islamic-inspired philanthropy, community empowerment, and sustainable aid. We operate on a 100% donation policy (Zero Overhead), channeling all funds directly to beneficiaries in Sirajganj, Moulvibazar, and beyond.",
      "slogan": "Charity does not decrease wealth",
      "foundingDate": "2024",
      "keywords": "Non-profit, NGO, Charity, Bangladesh, Islamic Philanthropy, Sadaqah, Zakat, Poverty Alleviation, Winter Relief, Emergency Aid",
      "knowsAbout": ["Community Empowerment", "Islamic Finance (Sadaqah)", "Disaster Relief", "Education Support"],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "West Shewrapara, Mirpur 271",
        "addressLocality": "Dhaka",
        "postalCode": "1216",
        "addressCountry": "BD"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+880-1726-021267",
        "contactType": "General Inquiry",
        "areaServed": "BD",
        "availableLanguage": ["en", "bn"]
      },
      "areaServed": [
        { "@type": "Place", "name": "Sirajganj" },
        { "@type": "Place", "name": "Moulvibazar" },
        { "@type": "Place", "name": "Kushtia" },
        { "@type": "Place", "name": "Dhaka" },
        { "@type": "Country", "name": "Bangladesh" }
      ],
      "sameAs": [
        "https://www.facebook.com/wedocharitywork/",
        "https://www.linkedin.com/company/wedocharity",
        "https://x.com/wedo_charity/",
        "https://www.google.com/maps?cid=36110182563957955"
      ],
      "founder": [
        { "@id": "https://wedocharity.com/#person-ilias" },
        { "@id": "https://wedocharity.com/#person-rabbi" },
        { "@id": "https://wedocharity.com/#person-mahin" },
        { "@id": "https://wedocharity.com/#person-dipto" }
      ],
      "potentialAction": {
        "@type": "DonateAction",
        "target": "https://wedocharity.com/#donate",
        "name": "Donate via bKash or Nagad",
        "description": "Support our projects. We accept bKash and Nagad. 100% of funds go to beneficiaries."
      }
    },

    {
      "@type": "WebSite",
      "@id": "https://wedocharity.com/#website",
      "url": "https://wedocharity.com",
      "name": "We Do Charity Official Site",
      "description": "Official platform for We Do Charity Foundation. Track projects, view transparency reports, and donate.",
      "publisher": { "@id": "https://wedocharity.com/#organization" },
      "inLanguage": "en-US",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://wedocharity.com/?s={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },

    {
      "@type": "WebPage",
      "@id": "https://wedocharity.com/#webpage",
      "url": "https://wedocharity.com",
      "name": "Home - We Do Charity Foundation",
      "isPartOf": { "@id": "https://wedocharity.com/#website" },
      "about": { "@id": "https://wedocharity.com/#organization" },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": "https://wedocharity.com/wp-content/uploads/2025/09/Project-6-FI.jpg",
        "caption": "Winter Charity Distribution in Bangladesh"
      },
      "breadcrumb": { "@id": "https://wedocharity.com/#breadcrumb" },
      "mainEntity": { "@id": "https://wedocharity.com/#project-list" }
    },

    {
      "@type": "BreadcrumbList",
      "@id": "https://wedocharity.com/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://wedocharity.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Projects",
          "item": "https://wedocharity.com/#projects"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Donate",
          "item": "https://wedocharity.com/#donate"
        }
      ]
    },

    {
      "@type": "SiteNavigationElement",
      "@id": "https://wedocharity.com/#navigation",
      "name": "Main Menu",
      "url": "https://wedocharity.com",
      "hasPart": [
        {
          "@type": "WebPage",
          "name": "Home",
          "url": "https://wedocharity.com/#home"
        },
        {
          "@type": "WebPage",
          "name": "About Us",
          "url": "https://wedocharity.com/#about"
        },
        {
          "@type": "WebPage",
          "name": "Projects",
          "url": "https://wedocharity.com/#projects"
        },
        {
          "@type": "WebPage",
          "name": "Donate Now",
          "url": "https://wedocharity.com/#donate"
        }
      ]
    },

    {
      "@type": "Person",
      "@id": "https://wedocharity.com/#person-ilias",
      "name": "Ilias Ahmed",
      "alternateName": "Ilias Sami",
      "jobTitle": "Co-Founder & Lead Organizer",
      "description": "SEO Consultant and driving force behind We Do Charity fundraising.",
      "birthDate": "2002-10-29",
      "image": "https://wedocharity.com/wp-content/uploads/2025/09/Ilias.png",
      "sameAs": [
        "https://www.linkedin.com/in/ilias-sami/",
        "https://www.facebook.com/ilias.sami.3699/",
        "https://x.com/IliasSami_",
        "https://www.instagram.com/iliassami_insta/"
      ],
      "worksFor": { "@id": "https://wedocharity.com/#organization" }
    },
    {
      "@type": "Person",
      "@id": "https://wedocharity.com/#person-rabbi",
      "name": "Rabbi Miah",
      "jobTitle": "Co-Founder & Operations Lead (Moulvibazar)",
      "image": "https://wedocharity.com/wp-content/uploads/2025/09/Rabbi-Vai-1.png",
      "sameAs": [
        "https://www.linkedin.com/in/seowithrabbi/",
        "https://www.facebook.com/seowithrabbi/"
      ],
      "worksFor": { "@id": "https://wedocharity.com/#organization" }
    },
    {
      "@type": "Person",
      "@id": "https://wedocharity.com/#person-mahin",
      "name": "Mutasim Billah Mahin",
      "alternateName": "KM Mahin",
      "jobTitle": "Co-Founder & Operations (Sirajganj)",
      "image": "https://wedocharity.com/wp-content/uploads/2025/09/Mahin-Vai.png",
      "sameAs": [
        "https://www.linkedin.com/in/mutasim-billah-mahin-4bb5072ab/",
        "https://www.facebook.com/Mahinmamud/"
      ],
      "worksFor": { "@id": "https://wedocharity.com/#organization" }
    },
    {
      "@type": "Person",
      "@id": "https://wedocharity.com/#person-dipto",
      "name": "Imtiaz Ahmed Dipto",
      "jobTitle": "Co-Founder & Content Strategy Lead",
      "image": "https://wedocharity.com/wp-content/uploads/2025/09/Imtiaz-1.png",
      "sameAs": [
        "https://www.linkedin.com/in/imtiazahmeddipto/",
        "https://www.facebook.com/ImtiazAhmedDipto.0/"
      ],
      "worksFor": { "@id": "https://wedocharity.com/#organization" }
    },

    {
      "@type": "ItemList",
      "@id": "https://wedocharity.com/#project-list",
      "name": "Completed Charity Projects",
      "description": "A catalog of 13 humanitarian projects completed by We Do Charity Foundation in 2024-2025, focusing on emergency relief and sustainable aid.",
      "url": "https://wedocharity.com/#projects",
      "numberOfItems": 13,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Project",
            "name": "Project 13: Support for Palestinian Families",
            "url": "https://wedocharity.com/project-13-support-for-palestinian-families-completed/",
            "description": "Emergency support for Palestinian families. Raised and distributed 34,680 BDT.",
            "location": { "@type": "Place", "name": "Palestine" },
            "startDate": "2025-09-01",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Project",
            "name": "Project 12: Project Mira",
            "url": "https://wedocharity.com/project-12-project-mira/",
            "description": "Financial and livelihood aid provided to Mira, a 70-year-old man.",
            "image": "https://wedocharity.com/wp-content/uploads/2025/09/Projeect-12-FI.png",
            "startDate": "2025-09-01",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Project",
            "name": "Project 11: Tara Banu Home Repair",
            "url": "https://wedocharity.com/project-11-tara-banu-home-repair-sanitary-facilities/",
            "description": "Home repair and sanitation facilities construction for an elderly widow.",
            "startDate": "2025-09-01",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Project",
            "name": "Project 10: Ramadan & Eid Charity Initiatives",
            "url": "https://wedocharity.com/project-10-ramadan-eid-charity-initiatives/",
            "description": "Provided food and dignity kits to 40+ families during Ramadan and Eid.",
            "startDate": "2025-03-01",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Project",
            "name": "Project 9: Standing With The Helpless",
            "url": "https://wedocharity.com/project-9-standing-with-the-helpless/",
            "description": "Raised ~20,000 BDT (~$164) to support a helpless family.",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Project",
            "name": "Project 8: Madrasa Bookshelf/Rack",
            "url": "https://wedocharity.com/project-8-madrasa-bookshelf-rack/",
            "description": "Furnished a Madrasa with bookshelves and racks to support education.",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "Project",
            "name": "Project 7: Kadamhata School Support",
            "url": "https://wedocharity.com/project-7-kadamhata-school/",
            "description": "Funded the education of 10 students at Kadamhata School in Moulvibazar.",
            "location": { "@type": "Place", "name": "Moulvibazar" },
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "Project",
            "name": "Project 6: Winter Packages 2024",
            "url": "https://wedocharity.com/project-6-winter-packages/",
            "description": "Distributed 70+ winter packages. Raised 43,200 BDT benefiting 95 people.",
            "image": "https://wedocharity.com/wp-content/uploads/2025/09/Project-6-FI.jpg",
            "startDate": "2024-12-01",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "Project",
            "name": "Project 5: Reshna Begum Roof Repair",
            "url": "https://wedocharity.com/project-5-reshna-begum-porch-roof-repair/",
            "description": "Raised 23,400 BDT (~$192) to repair the porch and roof for Reshna Begum.",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 10,
          "item": {
            "@type": "Project",
            "name": "Project 4: Omar Faruk’s University Enrollment",
            "url": "https://wedocharity.com/project-4-supporting-omar-faruks-university-enrollment/",
            "description": "Donated 11,000 BDT (~$90) to support university admission fees for Omar Faruk.",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 11,
          "item": {
            "@type": "Project",
            "name": "Project 3: Supporting Dukhuni",
            "url": "https://wedocharity.com/project-3-supporting-dukhuni-and-her-family/",
            "description": "Family empowerment project for 'Dukhuni', a widow in a small village.",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 12,
          "item": {
            "@type": "Project",
            "name": "Project 2: Al Madrasatul Arabiyatu Resources",
            "url": "https://wedocharity.com/project-2-supporting-al-madrasatul-arabiyatu-kushtia/",
            "description": "Provided educational resources to Al Madrasatul Arabiyatu in Kushtia.",
            "location": { "@type": "Place", "name": "Kushtia" },
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 13,
          "item": {
            "@type": "Project",
            "name": "Project 1: Eid Joy in Sirajganj",
            "url": "https://wedocharity.com/project-1-eid-joy-for-madrasa-students-and-teachers-in-sirajganj/",
            "description": "Provided Eid gifts and food to orphans and teachers at a Madrasa in Sirajganj.",
            "location": { "@type": "Place", "name": "Sirajganj" },
            "image": "https://wedocharity.com/wp-content/uploads/2025/09/Project-1-FI.jpg",
            "startDate": "2024-04-01",
            "organizer": { "@id": "https://wedocharity.com/#organization" }
          }
        }
      ]
    }
  ]
};