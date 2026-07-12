import { Project } from "@/types/project";

export const project10: Project = {
  "id": "project-10",
  "project_number": 10,
  "name": "Project Ramadan 2025",
  "date_range": "2025-02-28 → 2025-03-30",
  "status": "COMPLETED",
  "geography": "Sirajganj + Moulvibazar",
  "sub_projects": {
    "sadaqah_iftar_packages": {
      "target_bdt": 20000,
      "raised_bdt": 40000,
      "families_served": "12 families (planned 10, delivered 12 due to efficiency)",
      "package_contents": [
        "400g Dates",
        "2kg Flour",
        "1kg Lentils (Masoor)",
        "1kg Lentils (Kheshari)",
        "1kg Chickpeas",
        "1kg Puffed Rice",
        "1-1.5L Soybean Oil"
      ],
      "cost_per_package_bdt": 980,
      "savings_redirected_bdt": 8000,
      "savings_use": "Sanitary toilet for Tara Banu"
    },
    "madrasa_eid_packages": {
      "target_bdt": 60000,
      "raised_bdt": 60000,
      "beneficiaries": "28 madrasa students + 5 teachers = 33 total",
      "fabric_purchased": "130 gauge fabric (130 BDT/gauge = 16,500 BDT)",
      "tailoring": "35 sets Panjabi+Pajama at 300 BDT each = 10,000 BDT",
      "package_contents": [
        "Pilaf Rice 1kg",
        "Semai 1 pack",
        "Sugar 1kg",
        "Oil 1L",
        "Salt 1kg",
        "Laccha Semai 1 pack",
        "Lentils 1kg",
        "Soap 1",
        "Shampoo 5 mini packs",
        "Toothpaste",
        "Prayer Cap (Topi)",
        "Attar (Perfume)",
        "4 yards white cloth for Panjabi",
        "Market bag"
      ],
      "cost_per_package_bdt": 1618,
      "total_spent_bdt": 53409
    },
    "special_orphan_gift": {
      "beneficiary": "Orphan student at madrasa",
      "gift_items": [
        "New Panjabi",
        "Pajama",
        "Undershirt",
        "Towel (Gamcha)",
        "Dress for younger sister",
        "New shoes",
        "Essential food items"
      ],
      "cost_bdt": 1300
    },
    "surprise_eid_family": {
      "beneficiary": "Elderly day-laborer father (60+), mute/deaf son, wives; discovered via SEO colleague donation of 4,000 BDT + follow-up 1,020 BDT",
      "items_given": "2 Eid food packages (850 BDT each), Panjabis for father+son, gamchas, henna, 500 BDT cash each to mother and daughter-in-law, 2 dresses + hair accessories for Class-4 girl",
      "cost_bdt": 5500
    }
  },
  "total_collected_bdt": 204509,
  "total_distributed_bdt": 114709,
  "remaining_in_fund_bdt": 89800,
  "outcome": "Comprehensive Ramadan campaign covering iftar packages, Eid packages, orphan gifts, house repairs, and toilet construction.",
  "url": "/projects/project-10",
  "images": [],
  "stories": [
    {
      "name_alias": "Elderly Deaf-Mute Father+Son Family (Eid 2025)",
      "type": "family",
      "story": "Father (60+) worked as day laborer on day before Eid. Son mute and deaf. Son's wife former road construction worker (no current projects). Daughter in Class 4. Received Eid food packages, Panjabis, cash, and girl's dresses from SEO colleague's surprise donation.",
      "project": 10
    }
  ]
};
