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
  mission_bn?: string;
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
  mission: "We Do Charity is a transparent, youth-led mutual aid collective in Bangladesh. Operating since 2024 with a strict 100% donation policy, we disburse every Taka directly to beneficiaries for winter relief, local education grants, sanitary toilet construction, and home rehabilitation. Verified on-ground via operations hubs in Sirajganj, Moulvibazar, Kushtia, and Dhaka, we enforce strict recipient privacy while ensuring radical financial transparency with a live dynamic audit ledger.",
  mission_bn: "উই ডু চ্যারিটি বাংলাদেশে একদল তরুণের উদ্যোগে পরিচালিত একটি শতভাগ স্বচ্ছ ও জবাবদিহিতামূলক ত্রাণ তহবিল। ২০২৪ সাল থেকে আমাদের কোনো ধরনের প্রশাসনিক খরচ ছাড়াই অনুদানের প্রতিটি টাকা সরাসরি প্রান্তিক মানুষের শীতবস্ত্র বিতরণ, অস্বচ্ছল শিক্ষার্থীদের শিক্ষাবৃত্তি, স্বাস্থ্যসম্মত স্যানিটেশন স্থাপন ও জীর্ণ ঘর মেরামতের কাজে ব্যবহৃত হয়ে আসছে। সিরাজগঞ্জ, মৌলভীবাজার, কুষ্টিয়া ও ঢাকায় আমাদের মাঠ পর্যায়ের কর্মীদের দ্বারা পরিচালিত এই কার্যক্রমগুলোতে গ্রহীতাদের সম্মান ও গোপনীয়তা রক্ষার পাশাপাশি হিসাবের শতভাগ স্বচ্ছতা নিশ্চিত করা হয়।",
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
