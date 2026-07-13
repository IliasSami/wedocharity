import { Project } from "@/types/project";
import { allProjects as projects } from "@/data/projects";
export { projects };

export interface Founder {
  id: string;
  name: string;
  title: string;
  image: string;
  description: string;
  socials: {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}


export interface SiteData {
  organizationName: string;
  tagline: string;
  mission?: string;
  vision?: string;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  socials: {
    facebook: string;
    linkedin: string;
    twitter: string;
  };
  founders: Founder[];
  projects: Project[];
}

export const founders: Founder[] = [
  {
    id: "ilias-ahmed",
    name: "Ilias Ahmed",
    title: "Co-Founder & Operations Director",
    image: "/founders/ilias.webp",
    description: "SEO Consultant and driving force behind We Do Charity fundraising and operations.",
    socials: {
      linkedin: "https://www.linkedin.com/in/ilias-sami/",
      facebook: "https://www.facebook.com/ilias.sami.3699/",
      twitter: "https://x.com/IliasSami_",
      instagram: "https://www.instagram.com/iliassami_insta/"
    }
  },
  {
    id: "rabbi-miah",
    name: "Rabbi Miah",
    title: "Co-Founder & Operations Lead (Moulvibazar)",
    image: "/founders/rabbi.webp",
    description: "Regional Coordinator for Moulvibazar, overseeing all operational aspects in that region.",
    socials: {
      linkedin: "https://www.linkedin.com/in/seowithrabbi/",
      facebook: "https://www.facebook.com/seowithrabbi/"
    }
  },
  {
    id: "mutasim-billah",
    name: "Mutasim Billah Mahin",
    title: "Co-Founder & Operations (Sirajganj)",
    image: "/founders/mahin.webp",
    description: "Field Associate for beneficiary identification and support in areas like Sirajganj.",
    socials: {
      linkedin: "https://www.linkedin.com/in/mutasim-billah-mahin-4bb5072ab/",
      facebook: "https://www.facebook.com/Mahinmamud/"
    }
  },
  {
    id: "imtiaz-ahmed",
    name: "Imtiaz Ahmed Dipto",
    title: "Co-Founder & Technology Lead",
    image: "/founders/dipto.webp",
    description: "Responsible for website development, technical infrastructure, and digital tools.",
    socials: {
      linkedin: "https://www.linkedin.com/in/imtiazahmeddipto/",
      facebook: "https://www.facebook.com/ImtiazAhmedDipto.0/"
    }
  }
];


export const siteData: SiteData = {
  organizationName: "We Do Charity",
  tagline: "Charity does not decrease wealth",
  mission: "A transparent, youth-led mutual aid collective in Bangladesh providing zero-overhead winter relief, local education grants, and home rehabilitation.",
  vision: "Building a thriving society in Bangladesh by promoting generosity.",
  contact: {
    phone: "+880-1726-021267",
    email: "contact@wedocharity.com",
    address: "West Shewrapara, Mirpur 271, Dhaka 1216, BD"
  },
  socials: {
    facebook: "https://www.facebook.com/wedocharitywork/",
    linkedin: "https://www.linkedin.com/company/wedocharity",
    twitter: "https://x.com/wedo_charity/"
  },
  founders,
  projects
};
