export interface Founder {
  name: string;
  title: string;
  description: string;
  image: string;
  linkedin: string;
}

export interface SiteData {
  name: string;
  shortName: string;
  tagline: string;
  established: string;
  location: string;
  areasServed: string[];
  phone: string;
  address: string;
  email: string;
  socials: {
    facebook: string;
    linkedin: string;
    twitter: string;
  };
  mission: string;
  founders: Founder[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  amount: string;
  location: string;
  date: string;
  image: string | null;
}

export const siteData: SiteData = {
  name: "We Do Charity Foundation",
  shortName: "WDC Foundation",
  tagline: "Charity does not decrease wealth",
  established: "2024",
  location: "Dhaka, Bangladesh",
  areasServed: ["Sirajganj", "Moulvibazar", "Kushtia", "Dhaka"],
  phone: "+880-1726-021267",
  address: "West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh",
  email: "contact@wedocharity.com",
  socials: {
    facebook: "https://www.facebook.com/wedocharitywork/",
    linkedin: "https://www.linkedin.com/company/wedocharity",
    twitter: "https://x.com/wedo_charity/",
  },
  mission: "Operating through three pillars—Sharing Wealth (financial aid), Sharing Knowledge (education and skills), and Sharing Networks (community connections)—we foster ripple effects of generosity. Our vision: a thriving Bangladesh where acts of sadaqah multiply blessings, reduce poverty, and build resilient communities.",
  founders: [
    {
      name: "Ilias Ahmed",
      title: "Co-Founder & Lead Organizer",
      description: "SEO Consultant and driving force behind We Do Charity fundraising.",
      image: "https://wedocharity.com/wp-content/uploads/2025/09/Ilias.png",
      linkedin: "https://www.linkedin.com/in/ilias-sami/"
    },
    {
      name: "Rabbi Miah",
      title: "Co-Founder & Operations Lead (Moulvibazar)",
      description: "Regional Coordinator for Moulvibazar.",
      image: "https://wedocharity.com/wp-content/uploads/2025/09/Rabbi-Vai-1.png",
      linkedin: "https://www.linkedin.com/in/seowithrabbi/"
    },
    {
      name: "Mutasim Billah Mahin",
      title: "Co-Founder & Operations (Sirajganj)",
      description: "Field Associate for beneficiary identification in Sirajganj.",
      image: "https://wedocharity.com/wp-content/uploads/2025/09/Mahin-Vai.png",
      linkedin: "https://www.linkedin.com/in/mutasim-billah-mahin-4bb5072ab/"
    },
    {
      name: "Imtiaz Ahmed Dipto",
      title: "Co-Founder & Content Strategy Lead",
      description: "Technology Lead handling website development and digital tools.",
      image: "https://wedocharity.com/wp-content/uploads/2025/09/Imtiaz-1.png",
      linkedin: "https://www.linkedin.com/in/imtiazahmeddipto/"
    }
  ]
};

export const projectsData: Project[] = [
  {
    id: "project-15",
    title: "Project 15: Winter Relief Project 2025",
    description: "Distributed winter packages, blankets, and essential supplies to over 200 families.",
    amount: "131,263 BDT",
    location: "Various",
    date: "2026-01-01",
    image: null,
  },
  {
    id: "project-14",
    title: "Project 14: Light for Learning",
    description: "Addressed a critical daily issue for students at a family madrasa with donated funds.",
    amount: "N/A",
    location: "N/A",
    date: "2025-11-01",
    image: null,
  },
  {
    id: "project-13",
    title: "Project 13: Support for Palestinian Families",
    description: "Emergency support for Palestinian families. Raised and distributed 34,680 BDT.",
    amount: "34,680 BDT",
    location: "Palestine",
    date: "2025-09-01",
    image: null,
  },
  {
    id: "project-12",
    title: "Project 12: Project Mira",
    description: "Financial and livelihood aid provided to Mira, a 70-year-old man.",
    amount: "N/A",
    location: "Bangladesh",
    date: "2025-09-01",
    image: "https://wedocharity.com/wp-content/uploads/2025/09/Projeect-12-FI.png",
  },
  {
    id: "project-11",
    title: "Project 11: Tara Banu Home Repair",
    description: "Home repair and sanitation facilities construction for an elderly widow.",
    amount: "N/A",
    location: "Bangladesh",
    date: "2025-09-01",
    image: null,
  },
  {
    id: "project-10",
    title: "Project 10: Ramadan & Eid Charity Initiatives",
    description: "Provided food and dignity kits to 40+ families during Ramadan and Eid.",
    amount: "N/A",
    location: "Bangladesh",
    date: "2025-03-01",
    image: null,
  },
  {
    id: "project-9",
    title: "Project 9: Standing With The Helpless",
    description: "Raised ~20,000 BDT to support a helpless family.",
    amount: "20,000 BDT",
    location: "Bangladesh",
    date: "2025-02-01",
    image: null,
  },
  {
    id: "project-8",
    title: "Project 8: Madrasa Bookshelf/Rack",
    description: "Furnished a Madrasa with bookshelves and racks to support education.",
    amount: "N/A",
    location: "Bangladesh",
    date: "2025-01-01",
    image: null,
  },
  {
    id: "project-7",
    title: "Project 7: Kadamhata School Support",
    description: "Funded the education of 10 students at Kadamhata School in Moulvibazar.",
    amount: "N/A",
    location: "Moulvibazar",
    date: "2025-01-01",
    image: null,
  },
  {
    id: "project-6",
    title: "Project 6: Winter Packages 2024",
    description: "Distributed 70+ winter packages. Raised 43,200 BDT benefiting 95 people.",
    amount: "43,200 BDT",
    location: "Bangladesh",
    date: "2024-12-01",
    image: "https://wedocharity.com/wp-content/uploads/2025/09/Project-6-FI.jpg",
  },
  {
    id: "project-5",
    title: "Project 5: Reshna Begum Roof Repair",
    description: "Raised 23,400 BDT to repair the porch and roof for Reshna Begum.",
    amount: "23,400 BDT",
    location: "Bangladesh",
    date: "2024-10-01",
    image: null,
  },
  {
    id: "project-4",
    title: "Project 4: Omar Faruk’s University Enrollment",
    description: "Donated 11,000 BDT to support university admission fees for Omar Faruk.",
    amount: "11,000 BDT",
    location: "Bangladesh",
    date: "2024-08-01",
    image: null,
  },
  {
    id: "project-3",
    title: "Project 3: Supporting Dukhuni",
    description: "Family empowerment project for 'Dukhuni', a widow in a small village.",
    amount: "N/A",
    location: "Bangladesh",
    date: "2024-06-01",
    image: null,
  },
  {
    id: "project-2",
    title: "Project 2: Al Madrasatul Arabiyatu Resources",
    description: "Provided educational resources to Al Madrasatul Arabiyatu in Kushtia.",
    amount: "N/A",
    location: "Kushtia",
    date: "2024-05-01",
    image: null,
  },
  {
    id: "project-1",
    title: "Project 1: Eid Joy in Sirajganj",
    description: "Provided Eid gifts and food to orphans and teachers at a Madrasa in Sirajganj.",
    amount: "N/A",
    location: "Sirajganj",
    date: "2024-04-01",
    image: "https://wedocharity.com/wp-content/uploads/2025/09/Project-1-FI.jpg",
  }
];
