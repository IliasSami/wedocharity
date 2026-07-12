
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

export interface Project {
  id: string;
  name: string;
  url: string;
  description: string;
  location: string;
  startDate: string;
  raisedAmount: string;
  beneficiaries: string;
  purpose: string;
  fullDescription: string;
  images: string[];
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
    image: "/founders/ilias.jpg",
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
    image: "/founders/rabbi.jpg",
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
    image: "/founders/mahin.jpg",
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
    image: "/founders/dipto.jpg",
    description: "Responsible for website development, technical infrastructure, and digital tools.",
    socials: {
      linkedin: "https://www.linkedin.com/in/imtiazahmeddipto/",
      facebook: "https://www.facebook.com/ImtiazAhmedDipto.0/"
    }
  }
];

export const projects: Project[] = [
  {
    "id": "project-1",
    "name": "Eid Joy for Madrasa Students and Teachers in Sirajganj",
    "url": "/project-1-eid-joy-for-madrasa-students-and-teachers-in-sirajganj/",
    "description": "Provided Eid gifts and food to orphans and teachers at a Madrasa in Sirajganj.",
    "location": "Sirajganj, Bangladesh",
    "startDate": "2024-04-01",
    "raisedAmount": "N/A",
    "beneficiaries": "Madrasa students & teachers",
    "purpose": "Eid Joy and Food Relief",
    "fullDescription": "To celebrate the spirit of Eid, We Do Charity organized a special event at a Madrasa in Sirajganj. The foundation distributed Eid gifts, new clothes, and food to the orphan students and their teachers, ensuring they could participate in the joy of the festival without financial worry. This project established our early footprint in Sirajganj and set the tone for community-focused humanitarian work.",
    "images": [
      "/projects/project-1/122097961358572098.jpg",
      "/projects/project-1/122097961400572098.jpg",
      "/projects/project-1/122097961454572098.jpg",
      "/projects/project-1/122097961514572098.jpg",
      "/projects/project-1/122097961562572098.jpg",
      "/projects/project-1/122097961616572098.jpg",
      "/projects/project-1/122097961664572098.jpg",
      "/projects/project-1/122097961712572098.jpg",
      "/projects/project-1/122097961760572098.jpg",
      "/projects/project-1/122097961802572098.jpg",
      "/projects/project-1/122097961844572098.jpg",
      "/projects/project-1/122097961898572098.jpg",
      "/projects/project-1/122097961952572098.jpg",
      "/projects/project-1/122097962054572098.jpg",
      "/projects/project-1/122097962108572098.jpg",
      "/projects/project-1/122097962156572098.jpg",
      "/projects/project-1/122097962198572098.jpg",
      "/projects/project-1/122097962246572098.jpg",
      "/projects/project-1/122097962318572098.jpg",
      "/projects/project-1/122097962360572098.jpg",
      "/projects/project-1/122097962420572098.jpg",
      "/projects/project-1/122097962468572098.jpg",
      "/projects/project-1/122097962510572098.jpg",
      "/projects/project-1/122097962552572098.jpg",
      "/projects/project-1/122097962594572098.jpg",
      "/projects/project-1/122097962636572098.jpg",
      "/projects/project-1/122097962678572098.jpg",
      "/projects/project-1/122097962720572098.jpg",
      "/projects/project-1/122097962762572098.jpg",
      "/projects/project-1/122097962804572098.jpg",
      "/projects/project-1/122097962846572098.jpg",
      "/projects/project-1/122097962888572098.jpg",
      "/projects/project-1/122097962930572098.jpg",
      "/projects/project-1/122097962984572098.jpg",
      "/projects/project-1/122097963026572098.jpg",
      "/projects/project-1/122097963068572098.jpg",
      "/projects/project-1/122097963110572098.jpg",
      "/projects/project-1/122097963158572098.jpg",
      "/projects/project-1/122099007686572098.jpg",
      "/projects/project-1/122099007728572098.jpg",
      "/projects/project-1/122099007812572098.jpg",
      "/projects/project-1/122099007926572098.jpg",
      "/projects/project-1/122099008022572098.jpg",
      "/projects/project-1/122099008088572098.jpg",
      "/projects/project-1/122099008160572098.jpg",
      "/projects/project-1/122099008214572098.jpg",
      "/projects/project-1/122099008268572098.jpg",
      "/projects/project-1/122099008334572098.jpg",
      "/projects/project-1/122099008556572098.jpg",
      "/projects/project-1/122099008616572098.jpg",
      "/projects/project-1/122099008676572098.jpg",
      "/projects/project-1/122099008718572098.jpg",
      "/projects/project-1/122099008820572098.jpg",
      "/projects/project-1/122099008904572098.jpg",
      "/projects/project-1/122099120582572098.jpg",
      "/projects/project-1/122099120630572098.jpg",
      "/projects/project-1/122099120672572098.jpg"
    ]
  },
  {
    "id": "project-2",
    "name": "Supporting Al Madrasatul Arabiyatu in Kushtia",
    "url": "/project-2-supporting-al-madrasatul-arabiyatu-kushtia/",
    "description": "Provided educational resources to Al Madrasatul Arabiyatu in Kushtia.",
    "location": "Kushtia, Bangladesh",
    "startDate": "2024-06-01",
    "raisedAmount": "N/A",
    "beneficiaries": "Madrasa students",
    "purpose": "Educational Support",
    "fullDescription": "Education is one of the core pillars of We Do Charity. In this project, we provided critical educational resources, including Islamic texts and learning materials, to Al Madrasatul Arabiyatu located in Kushtia. This initiative empowered students and teachers with the necessary tools to continue their Islamic and general studies effectively.",
    "images": [
      "/projects/project-2/122144429300572098.jpg",
      "/projects/project-2/923198503329445.mp4"
    ]
  },
  {
    "id": "project-3",
    "name": "Supporting Dukhuni and Her Family",
    "url": "/project-3-supporting-dukhuni-and-her-family/",
    "description": "Family empowerment project for 'Dukhuni', a widow in a small village.",
    "location": "Bangladesh",
    "startDate": "2024-07-01",
    "raisedAmount": "N/A",
    "beneficiaries": "1 Family",
    "purpose": "Family Empowerment & Livelihood",
    "fullDescription": "This project targeted the direct upliftment of an impoverished widow known as Dukhuni. We Do Charity provided financial assistance and basic necessities to ensure her family's immediate survival and laid the groundwork for their long-term economic stability. It stands as a testament to our commitment to standing beside the most vulnerable members of society.",
    "images": [
      "/projects/project-3/122103745184572098.jpg",
      "/projects/project-3/122103813668572098.jpg",
      "/projects/project-3/122103813764572098.jpg",
      "/projects/project-3/1245509093244578.mp4"
    ]
  },
  {
    "id": "project-4",
    "name": "Omar Faruk’s University Enrollment",
    "url": "/project-4-supporting-omar-faruks-university-enrollment/",
    "description": "Donated 11,000 BDT to support university admission fees for Omar Faruk.",
    "location": "Bangladesh",
    "startDate": "2024-08-01",
    "raisedAmount": "11,000 BDT",
    "beneficiaries": "1 Student",
    "purpose": "Higher Education Scholarship",
    "fullDescription": "Omar Faruk is a brilliant and hardworking student who faced financial barriers to entering university. Understanding that knowledge is a tool for empowerment, We Do Charity successfully raised and donated 11,000 BDT to cover his complete university admission fees. This intervention allowed him to pursue higher education and build a better future for himself and his community.",
    "images": [
      "/projects/project-4/122102662616572098.jpg"
    ]
  },
  {
    "id": "project-5",
    "name": "Reshna Begum Porch/Roof Repair",
    "url": "/project-5-reshna-begum-porch-roof-repair/",
    "description": "Raised 23,400 BDT to repair the porch and roof for Reshna Begum.",
    "location": "Bangladesh",
    "startDate": "2024-09-01",
    "raisedAmount": "23,400 BDT",
    "beneficiaries": "1 Family",
    "purpose": "Housing & Infrastructure Repair",
    "fullDescription": "Reshna Begum's home was in a state of severe disrepair, with a collapsing roof and porch leaving her family exposed to harsh weather. Through generous donor support, We Do Charity raised 23,400 BDT to completely reconstruct the roof and repair the porch, providing her family with a safe, dry, and secure living environment.",
    "images": [
      "/projects/project-5/122111856626572098.jpg",
      "/projects/project-5/122111856674572098.jpg",
      "/projects/project-5/122111856722572098.jpg",
      "/projects/project-5/122111856788572098.jpg",
      "/projects/project-5/122111856878572098.jpg"
    ]
  },
  {
    "id": "project-6",
    "name": "Winter Packages 2024",
    "url": "/project-6-winter-packages/",
    "description": "Distributed 70+ winter packages. Raised 43,200 BDT benefiting 95 people.",
    "location": "Bangladesh",
    "startDate": "2024-12-01",
    "raisedAmount": "43,200 BDT",
    "beneficiaries": "95 Individuals (70 Families)",
    "purpose": "Winter Relief",
    "fullDescription": "During the harsh winter of 2024, We Do Charity launched a rapid-response winter relief campaign. We successfully raised 43,200 BDT, which was utilized to purchase and distribute over 70 comprehensive winter packages containing heavy blankets and warm clothing. This initiative directly protected 95 vulnerable individuals from extreme cold.",
    "images": [
      "/projects/project-6/122125305662572098.jpg",
      "/projects/project-6/122132438828572098.jpg",
      "/projects/project-6/122132438870572098.jpg"
    ]
  },
  {
    "id": "project-7",
    "name": "Kadamhata School Support",
    "url": "/project-7-kadamhata-school/",
    "description": "Funded the education of 10 students at Kadamhata School in Moulvibazar.",
    "location": "Moulvibazar, Bangladesh",
    "startDate": "2025-01-01",
    "raisedAmount": "N/A",
    "beneficiaries": "10 Students",
    "purpose": "Education & Skill Development",
    "fullDescription": "In the Moulvibazar region, access to continued education is a challenge for impoverished families. We Do Charity adopted the educational expenses for 10 bright students at Kadamhata High School. By covering their tuition and providing necessary resources, we ensured these students could remain in school and pursue their academic dreams without financial interruption.",
    "images": [
      "/projects/project-7/122141791688572098.jpg"
    ]
  },
  {
    "id": "project-8",
    "name": "Madrasa Bookshelf/Rack",
    "url": "/project-8-madrasa-bookshelf-rack/",
    "description": "Furnished a Madrasa with bookshelves and racks to support education.",
    "location": "Bangladesh",
    "startDate": "2025-02-01",
    "raisedAmount": "N/A",
    "beneficiaries": "Madrasa students & teachers",
    "purpose": "Educational Infrastructure",
    "fullDescription": "Proper infrastructure is essential for effective learning. We Do Charity identified a local Madrasa struggling with disorganized and damaged educational materials due to a lack of storage. We funded and installed custom bookshelves and racks, safely organizing the institution's books and creating a better learning environment for all students.",
    "images": [
      "/projects/project-8/1904179383745649.mp4",
      "/projects/project-8/2925545064305884.mp4"
    ]
  },
  {
    "id": "project-9",
    "name": "Standing With The Helpless",
    "url": "/project-9-standing-with-the-helpless/",
    "description": "Raised ~20,000 BDT to support a helpless family.",
    "location": "Bangladesh",
    "startDate": "2025-02-15",
    "raisedAmount": "20,000 BDT",
    "beneficiaries": "1 Family",
    "purpose": "Emergency Financial Aid",
    "fullDescription": "When an extremely vulnerable family faced a sudden crisis leaving them entirely helpless, We Do Charity stepped in to provide an emergency safety net. Our donors quickly rallied to raise approximately 20,000 BDT, which was handed over directly to the family to cover their immediate survival needs, medical costs, and food security.",
    "images": [
      "/projects/project-9/122142093020572098.jpg",
      "/projects/project-9/3813154972268662.mp4"
    ]
  },
  {
    "id": "project-10",
    "name": "Ramadan & Eid Charity Initiatives",
    "url": "/project-10-ramadan-eid-charity-initiatives/",
    "description": "Provided food and dignity kits to 40+ families during Ramadan and Eid.",
    "location": "Bangladesh",
    "startDate": "2025-03-01",
    "raisedAmount": "N/A",
    "beneficiaries": "40+ Families",
    "purpose": "Ramadan Food & Eid Relief",
    "fullDescription": "The holy month of Ramadan is a time of immense spiritual significance and heightened community need. We Do Charity launched a large-scale initiative distributing nutritious food parcels for Iftar and Suhoor, alongside Eid dignity kits, to over 40 families. This allowed the beneficiaries to observe fasting with dignity and celebrate Eid with joy.",
    "images": [
      "/projects/project-10/122168632916572098.jpg",
      "/projects/project-10/122168717444572098.jpg",
      "/projects/project-10/122168717492572098.jpg",
      "/projects/project-10/122168724800572098.jpg",
      "/projects/project-10/122168724842572098.jpg",
      "/projects/project-10/122168724884572098.jpg",
      "/projects/project-10/122169042998572098.jpg",
      "/projects/project-10/122169966314572098.jpg",
      "/projects/project-10/122170219586572098.jpg",
      "/projects/project-10/122170219640572098.jpg",
      "/projects/project-10/122170219700572098.jpg",
      "/projects/project-10/122170305644572098.jpg",
      "/projects/project-10/122170305698572098.jpg",
      "/projects/project-10/122170305740572098.jpg",
      "/projects/project-10/122170305782572098.jpg",
      "/projects/project-10/122170305836572098.jpg",
      "/projects/project-10/122170305884572098.jpg",
      "/projects/project-10/122170305932572098.jpg",
      "/projects/project-10/122170305974572098.jpg",
      "/projects/project-10/122170306016572098.jpg",
      "/projects/project-10/122170306058572098.jpg",
      "/projects/project-10/122177559398572098.jpg",
      "/projects/project-10/122177559668572098.jpg",
      "/projects/project-10/122177916374572098.jpg",
      "/projects/project-10/122177916428572098.jpg",
      "/projects/project-10/122177916470572098.jpg",
      "/projects/project-10/122177916530572098.jpg",
      "/projects/project-10/122177916572572098.jpg",
      "/projects/project-10/122177916644572098.jpg",
      "/projects/project-10/122177916692572098.jpg",
      "/projects/project-10/122177916746572098.jpg",
      "/projects/project-10/122177916818572098.jpg",
      "/projects/project-10/122177916854572098.jpg",
      "/projects/project-10/122177916902572098.jpg",
      "/projects/project-10/122177916950572098.jpg",
      "/projects/project-10/122177916998572098.jpg",
      "/projects/project-10/122177917052572098.jpg",
      "/projects/project-10/122177917100572098.jpg",
      "/projects/project-10/122177917148572098.jpg",
      "/projects/project-10/122177917214572098.jpg",
      "/projects/project-10/122177917250572098.jpg",
      "/projects/project-10/122177917310572098.jpg",
      "/projects/project-10/122177917388572098.jpg",
      "/projects/project-10/122177917436572098.jpg",
      "/projects/project-10/122177917490572098.jpg",
      "/projects/project-10/122177917550572098.jpg",
      "/projects/project-10/122177917604572098.jpg",
      "/projects/project-10/122177917670572098.jpg",
      "/projects/project-10/122177917712572098.jpg",
      "/projects/project-10/122177917772572098.jpg",
      "/projects/project-10/122177917820572098.jpg",
      "/projects/project-10/122177917868572098.jpg",
      "/projects/project-10/122177917910572098.jpg",
      "/projects/project-10/122177917964572098.jpg",
      "/projects/project-10/122177918036572098.jpg",
      "/projects/project-10/122177918090572098.jpg",
      "/projects/project-10/122177918174572098.jpg",
      "/projects/project-10/122177918228572098.jpg",
      "/projects/project-10/122177918270572098.jpg",
      "/projects/project-10/122177918318572098.jpg",
      "/projects/project-10/122177918372572098.jpg",
      "/projects/project-10/122177918426572098.jpg",
      "/projects/project-10/122177918468572098.jpg",
      "/projects/project-10/122177918534572098.jpg",
      "/projects/project-10/122177918600572098.jpg",
      "/projects/project-10/122177918642572098.jpg",
      "/projects/project-10/122177918684572098.jpg",
      "/projects/project-10/122177918726572098.jpg",
      "/projects/project-10/122177918780572098.jpg",
      "/projects/project-10/122177918822572098.jpg",
      "/projects/project-10/122177918888572098.jpg",
      "/projects/project-10/122177918942572098.jpg",
      "/projects/project-10/122177919014572098.jpg",
      "/projects/project-10/122177919086572098.jpg",
      "/projects/project-10/122177919134572098.jpg",
      "/projects/project-10/122177919182572098.jpg",
      "/projects/project-10/122177919236572098.jpg",
      "/projects/project-10/122177919326572098.jpg",
      "/projects/project-10/122177919386572098.jpg",
      "/projects/project-10/122177919452572098.jpg",
      "/projects/project-10/122177919494572098.jpg",
      "/projects/project-10/122177919548572098.jpg",
      "/projects/project-10/122177919590572098.jpg",
      "/projects/project-10/122177919626572098.jpg",
      "/projects/project-10/122177919674572098.jpg",
      "/projects/project-10/122177919722572098.jpg",
      "/projects/project-10/122177919794572098.jpg",
      "/projects/project-10/122177919836572098.jpg",
      "/projects/project-10/122177919914572098.jpg",
      "/projects/project-10/122177919968572098.jpg",
      "/projects/project-10/122177920022572098.jpg",
      "/projects/project-10/122177920076572098.jpg",
      "/projects/project-10/122177920136572098.jpg",
      "/projects/project-10/122177920208572098.jpg",
      "/projects/project-10/122177920262572098.jpg",
      "/projects/project-10/122177920304572098.jpg",
      "/projects/project-10/122177920364572098.jpg",
      "/projects/project-10/122177920418572098.jpg",
      "/projects/project-10/122177920484572098.jpg",
      "/projects/project-10/122177920544572098.jpg",
      "/projects/project-10/122177920616572098.jpg",
      "/projects/project-10/122177920664572098.jpg",
      "/projects/project-10/122177952872572098.jpg",
      "/projects/project-10/122178520214572098.jpg",
      "/projects/project-10/122178520256572098.jpg",
      "/projects/project-10/122178520298572098.jpg",
      "/projects/project-10/122178520340572098.jpg",
      "/projects/project-10/122178520382572098.jpg",
      "/projects/project-10/122178636794572098.jpg",
      "/projects/project-10/1539252619982855.mp4"
    ]
  },
  {
    "id": "project-11",
    "name": "Tara Banu Home Repair",
    "url": "/project-11-tara-banu-home-repair-sanitary-facilities/",
    "description": "Home repair and sanitation facilities construction for an elderly widow.",
    "location": "Bangladesh",
    "startDate": "2025-05-01",
    "raisedAmount": "N/A",
    "beneficiaries": "1 Elderly Widow",
    "purpose": "Housing & Sanitation",
    "fullDescription": "Tara Banu, an elderly widow, was living in unsanitary and dangerous housing conditions. Recognizing her critical need, We Do Charity executed a comprehensive home repair project. We not only repaired the structural integrity of her home but also constructed entirely new sanitary facilities, ensuring she could live her remaining years with safety and dignity.",
    "images": [
      "/projects/project-11/1175092374360007.mp4",
      "/projects/project-11/627578110276015.mp4",
      "/projects/project-11/712996828176765.mp4"
    ]
  },
  {
    "id": "project-12",
    "name": "Project Mira",
    "url": "/project-12-project-mira/",
    "description": "Financial and livelihood aid provided to Mira, a 70-year-old man.",
    "location": "Bangladesh",
    "startDate": "2025-07-01",
    "raisedAmount": "N/A",
    "beneficiaries": "1 Elderly Man (Mira)",
    "purpose": "Elderly Care & Livelihood Support",
    "fullDescription": "Mira, a 70-year-old man, was struggling to survive without a steady source of income or family support. We Do Charity initiated Project Mira to provide him with sustainable financial aid and livelihood support. This intervention alleviated his daily struggles for food and medicine, demonstrating our commitment to elderly care.",
    "images": [
      "/projects/project-12/1081258893908602.mp4",
      "/projects/project-12/1627674621284387.mp4"
    ]
  },
  {
    "id": "project-13",
    "name": "Support for Palestinian Families",
    "url": "/project-13-support-for-palestinian-families-completed/",
    "description": "Emergency support for Palestinian families. Raised and distributed 34,680 BDT.",
    "location": "Palestine",
    "startDate": "2025-09-01",
    "raisedAmount": "34,680 BDT",
    "beneficiaries": "Palestinian Refugees",
    "purpose": "International Emergency Relief",
    "fullDescription": "In an expression of global Islamic solidarity and humanitarian compassion, We Do Charity extended its reach beyond Bangladesh. We launched an emergency fundraising campaign for Palestinian families, successfully raising 34,680 BDT. These funds were securely channeled to provide critical medical, food, and survival aid to those affected by the crisis.",
    "images": [
      "/projects/project-13/1399681207725395.mp4"
    ]
  },
  {
    "id": "project-14",
    "name": "Light for Learning at Our Family Madrasa",
    "url": "/project-14-light-for-learning/",
    "description": "Addressed a critical daily issue for students at a family madrasa.",
    "location": "Bangladesh",
    "startDate": "2025-10-01",
    "raisedAmount": "N/A",
    "beneficiaries": "Madrasa Students",
    "purpose": "Educational Infrastructure (Lighting)",
    "fullDescription": "Students at a local family Madrasa were struggling to study during frequent power outages and in dimly lit rooms. The 'Light for Learning' project addressed this by funding and installing reliable lighting systems and backup power. This simple yet profound infrastructure upgrade significantly improved the students' ability to study safely and effectively.",
    "images": [
      "/projects/project-14/1827259561395790.mp4"
    ]
  },
  {
    "id": "project-15",
    "name": "Winter Relief Project 2025",
    "url": "/project-15-winter-relief-project-2025/",
    "description": "Delivered winter aid to people facing harsh conditions. Raised 131,263 BDT.",
    "location": "Bangladesh",
    "startDate": "2025-12-01",
    "raisedAmount": "131,263 BDT",
    "beneficiaries": "246 Individuals (200+ Families)",
    "purpose": "Winter Relief",
    "fullDescription": "Our most impactful seasonal campaign to date. The Winter Relief Project 2025 raised a massive 131,263 BDT through widespread community support. We distributed premium winter packages, heavy blankets, and warm clothing to over 200 families, directly protecting 246 vulnerable individuals from life-threatening cold temperatures. The project's unprecedented transparency and scale set a new benchmark for We Do Charity.",
    "images": [
      "/projects/project-15/122223410810572098.jpg",
      "/projects/project-15/122224371992572098.jpg",
      "/projects/project-15/122224372028572098.jpg",
      "/projects/project-15/122224372070572098.jpg",
      "/projects/project-15/122224372106572098.jpg",
      "/projects/project-15/122224492184572098.jpg",
      "/projects/project-15/122224492220572098.jpg",
      "/projects/project-15/122224492256572098.jpg",
      "/projects/project-15/122224492292572098.jpg",
      "/projects/project-15/122225002076572098.jpg",
      "/projects/project-15/122226802352572098.jpg",
      "/projects/project-15/122226802394572098.jpg",
      "/projects/project-15/122226802442572098.jpg",
      "/projects/project-15/122226802484572098.jpg",
      "/projects/project-15/122226802532572098.jpg",
      "/projects/project-15/122226802574572098.jpg",
      "/projects/project-15/122226802622572098.jpg",
      "/projects/project-15/122226802676572098.jpg",
      "/projects/project-15/122226802724572098.jpg",
      "/projects/project-15/122226802766572098.jpg",
      "/projects/project-15/122226802808572098.jpg",
      "/projects/project-15/122226802856572098.jpg",
      "/projects/project-15/122226802898572098.jpg",
      "/projects/project-15/122226802952572098.jpg",
      "/projects/project-15/122226803000572098.jpg",
      "/projects/project-15/122226803042572098.jpg",
      "/projects/project-15/122226805184572098.jpg",
      "/projects/project-15/122226805226572098.jpg",
      "/projects/project-15/122226805274572098.jpg",
      "/projects/project-15/122227256042572098.jpg",
      "/projects/project-15/122227256108572098.jpg",
      "/projects/project-15/122227256156572098.jpg",
      "/projects/project-15/122227256204572098.jpg",
      "/projects/project-15/122227256252572098.jpg",
      "/projects/project-15/122227256300572098.jpg",
      "/projects/project-15/122227256348572098.jpg",
      "/projects/project-15/122227256390572098.jpg",
      "/projects/project-15/122227256432572098.jpg",
      "/projects/project-15/122227256480572098.jpg",
      "/projects/project-15/122227256522572098.jpg",
      "/projects/project-15/122227256564572098.jpg",
      "/projects/project-15/122227256606572098.jpg",
      "/projects/project-15/122227256654572098.jpg",
      "/projects/project-15/122227256702572098.jpg",
      "/projects/project-15/122227256756572098.jpg",
      "/projects/project-15/122227256804572098.jpg",
      "/projects/project-15/122227256864572098.jpg",
      "/projects/project-15/122227389350572098.jpg",
      "/projects/project-15/122227389398572098.jpg",
      "/projects/project-15/122227389440572098.jpg",
      "/projects/project-15/122227389482572098.jpg"
    ]
  }
];

export const siteData: SiteData = {
  organizationName: "We Do Charity Foundation",
  tagline: "Charity does not decrease wealth",
  mission: "Poverty alleviation, education, and community support through Islamic-inspired initiatives.",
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
