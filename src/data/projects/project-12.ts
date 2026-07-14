import { Project } from "@/types/project";
import { getOngoingDonations } from "@/utils/finance";

const baseToiletCost = 6544;
const ongoingDonations = getOngoingDonations("2025-04-27", 500);

export const project12: Project = {
  "id": "project-mira",
  "project_number": 12,
  "name": "Project Mira",
  "name_bn": "প্রজেক্ট মিরা",
  "date_range": "2025-04-27 → ongoing (monthly food support)",
  "date_range_bn": "২৭ এপ্রিল ২০২৫ → চলমান (মাসিক খাদ্য সহায়তা)",
  "status": "COMPLETED (toilet) + ONGOING (monthly support)",
  "geography": "Sirajganj region (village near WDC team)",
  "geography_bn": "সিরাজগঞ্জ অঞ্চল (উই ডু চ্যারিটি দলের পার্শ্ববর্তী গ্রাম)",
  "beneficiaries": "Mira (~70 years old) — who lives with physical and speech difficulties. His wife gathers rice and lentils from neighbors, as their son is unable to assist them. They rely on community charity.",
  "beneficiaries_bn": "মিরা (বয়স প্রায় ৭০ বছর) — যিনি শারীরিক ও বাকপ্রতিবন্ধী। তার স্ত্রী প্রতিবেশীদের কাছ থেকে চাল-ডাল চেয়ে আনেন, কারণ তাদের ছেলে সাহায্য করতে অক্ষম। তারা সাহায্য-সহযোগিতার ওপর চলছিলেন।",
  "how_found": "WDC team member spotted Mira on road from van — hands and legs shaking badly",
  "toilet_cost_bdt": 6544,
  "raised_bdt": baseToiletCost + ongoingDonations,
  "spent_bdt": baseToiletCost + ongoingDonations,
  "expense_breakdown": {
    "slab_column": 1770,
    "tin": 2935,
    "transportation": 800,
    "wood": 712,
    "cashout_charge": 117,
    "wire_iron": 170,
    "monthly_food_support_accumulated": ongoingDonations
  },
  "update_june_2025": "SEO community member arranged monthly food support. WDC bought and installed new fan (650 BDT) due to extreme summer heat.",
  "ongoing_need": "2,000-3,000 BDT/month to secure their monthly food supply",
  "outcome": "Toilet built. Monthly food secured via SEO community. Fan installed.",
  "outcome_bn": "স্যানিটারি টয়লেট নির্মিত হয়েছে। এসইও সম্প্রদায়ের মাধ্যমে মাসিক খাদ্যসামগ্রী নিশ্চিত করা হয়েছে এবং গরমে ব্যবহারের জন্য একটি স্ট্যান্ড ফ্যান বসানো হয়েছে।",
  "full_story_html": "\n<h2>The Situation: An Abandoned Elderly Couple</h2>\n<p>Mira, a resident of Sirajganj who is approximately 70 years old, lives with severe physical and mental disabilities that make it extremely difficult to speak. His hands and legs shake uncontrollably. His elderly wife is forced to gather rice and lentils from neighboring houses to survive. Although they have a son, he is unable to support them, leaving them in extreme hardship in a dilapidated home with no fan and no toilet.</p>\n<p>Our founder, Ilias Sami, spotted Mira on the side of a rural road from a van. Mira was shaking severely, unable to walk. Ilias stopped to investigate, visited their home, and instantly launched a relief initiative.</p>\n\n<h2>The Construction & Ongoing Food Support</h2>\n<p>We raised 6,544 BDT to build a private, secure sanitary toilet for Mira and his wife. The itemized cost breakdown was:\n<ul class=\"list-disc pl-6 mb-6\">\n  <li><strong>Slab and Column:</strong> 1,770 BDT</li>\n  <li><strong>Tin Sheets:</strong> 2,935 BDT</li>\n  <li><strong>Wood:</strong> 712 BDT</li>\n  <li><strong>Transportation:</strong> 800 BDT</li>\n  <li><strong>Wire and Iron:</strong> 170 BDT</li>\n  <li><strong>Cashout Charges:</strong> 117 BDT</li>\n</ul>\nFollowing the installation, a generous donor from our SEO community stepped forward to provide monthly food support. During the extreme summer heat in June 2025, We Do Charity also purchased and installed a new standing fan (650 BDT) to keep them comfortable.</p>\n\n<h2>Frequently Asked Questions</h2>\n<div class=\"faq-section bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl my-8\">\n  <p class=\"font-bold text-lg mb-2\">Q: Is the support for Mira ongoing?</p>\n  <p class=\"text-gray-600 dark:text-gray-400 mb-4\">A: Yes, we provide ongoing monthly food support funded by an SEO donor so they do not have to seek donations on the street.</p>\n  \n  <p class=\"font-bold text-lg mb-2\">Q: What was the cost of the fan installed in June?</p>\n  <p class=\"text-gray-600 dark:text-gray-400 mb-4\">A: The fan cost 650 BDT and was purchased from the Moulvibazar market during a severe summer heatwave.</p>\n  \n  <p class=\"font-bold text-lg mb-2\">Q: How does this project link to others?</p>\n  <p class=\"text-gray-600 dark:text-gray-400\">A: It is semantically linked to <a href=\"/projects/dukhuni-aunty-annual-support\">Project 3: Dukhuni Aunty Annual Support</a> and <a href=\"/projects/mill-driver-family-annual-support\">Project 9: Mill Driver Family Support</a>, focusing on long-term rehabilitation.</p>\n</div>\n",
  "url": "/projects/project-mira",
  "images": [
    "/projects/project-12/cover.jpg",
    "/projects/project-12/1081258893908602.mp4",
    "/projects/project-12/1627674621284387.mp4"
  ],
  "stories": [
    {
      "name_alias": "Mira",
      "name_alias_bn": "মিরা",
      "type": "individual",
      "age_approx": 70,
      "story": "An elderly resident living with physical and speech difficulties. His wife gathered food from neighbors, and they had no fan or toilet. We constructed a sanitary toilet, installed a fan, and secured monthly food support.",
      "story_bn": "শারীরিক ও বাকপ্রতিবন্ধকতায় ভুগতে থাকা একজন প্রবীণ মানুষ। তার স্ত্রী খাবারের জন্য প্রতিবেশীদের ওপর নির্ভরশীল ছিলেন এবং ঘরে কোনো ফ্যান বা টয়লেট ছিল না। আমরা একটি স্যানিটারি টয়লেট তৈরি করেছি, ফ্যান লাগিয়েছি এবং নিয়মিত খাদ্যসামগ্রীর ব্যবস্থা করেছি।",
      "project": 12
    }
  ]
};
