"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, HeartHandshake, Home as HomeIcon, Snowflake } from "lucide-react";
import { localizeHref, type LocaleCode } from "@/lib/i18n/config";

interface CategoryLocaleCopy {
  tabs: Record<"winter" | "education" | "shelter" | "ramadan", { name: string; tagline: string; achievements: string[] }>;
  explorePillar: string;
  raised: string;
  spent: string;
  anchorCase: string;
  readAudit: string;
  pillarBtn: string;
}

const STATS_I18N: Record<LocaleCode, CategoryLocaleCopy> = {
  en: {
    explorePillar: "Explore Pillar Hub →",
    raised: "Total Raised",
    spent: "Field Disbursed",
    anchorCase: "Anchor Case Study",
    readAudit: "Inspect Audit",
    pillarBtn: "Pillar Overview",
    tabs: {
      winter: {
        name: "Winter & Climate",
        tagline: "Heavy thermal blankets and winter food rations across northern cold-wave zones.",
        achievements: [
          "Door-to-door poverty-indexed beneficiary verification ahead of January cold snaps",
          "Direct wholesale blanket procurement with zero middleman fees",
          "Transport and logistics paid personally by co-founders",
        ],
      },
      education: {
        name: "Education & Madrasas",
        tagline: "University enrollment bridges, bookshelves, bedding, LED lighting, and PA systems.",
        achievements: [
          "Prevented public university admission dropout for rural merit scholar Omar Faruk",
          "Upgraded Hifzkhana acoustics, LED lighting, timber bookshelves, and student bedding",
          "Co-hosted orphan Iftar and Eid gift drive with SSC 2020 classmates",
        ],
      },
      shelter: {
        name: "Shelter & WASH",
        tagline: "Pond-bank house stabilization, corrugated tin roofs, and enclosed sanitary latrines.",
        achievements: [
          "Stabilized Tara Banu's pond-edge house and built an enclosed sanitary toilet",
          "Constructed durable corrugated-tin home for elderly widow Rahela Chachi",
          "Rebuilt collapsed backyard roof porch for Reshna Begum's household",
        ],
      },
      ramadan: {
        name: "Ramadan & Zakat",
        tagline: "Calibrated Zakat food rations, bereaved family stipends, and emergency solidarity.",
        achievements: [
          "Engineered 20-item Big Packages including dates, protein staples, ORS saline, and clothing",
          "Reallocated wholesale procurement savings directly into monthly bereaved-family stipends",
          "Maintained 100% Zakat segregation with public line-item accounting",
        ],
      },
    },
  },
  bn: {
    explorePillar: "পিলার হাব দেখুন →",
    raised: "মোট সংগৃহীত",
    spent: "মাঠ পর্যায়ে বিতরণ",
    anchorCase: "প্রধান কেস স্টাডি",
    readAudit: "অডিট প্রতিবেদন দেখুন",
    pillarBtn: "পিলার সারসংক্ষেপ",
    tabs: {
      winter: {
        name: "শীতবস্ত্র ও জলবায়ু সহনশীলতা",
        tagline: "উত্তরাঞ্চলের শৈত্যপ্রবাহ এলাকায় উন্নত মানের কম্বল ও শীতকালীন খাদ্য সহায়তা।",
        achievements: [
          "জানুয়ারির তীব্র শৈত্যপ্রবাহের আগেই বাড়ি বাড়ি গিয়ে দরিদ্র পরিবার যাচাই",
          "কোনো মধ্যস্বত্বভোগী ছাড়াই পাইকারি দরে সরাসরি কম্বল সংগ্রহ",
          "পরিবহন ও যাতায়াতের সম্পূর্ণ খরচ সহ-প্রতিষ্ঠাতাদের ব্যক্তিগত তহবিল থেকে বহন",
        ],
      },
      education: {
        name: "শিক্ষা ও মাদ্রাসা উন্নয়ন",
        tagline: "বিশ্ববিদ্যালয় ভর্তি সহায়তা, কাঠের বুকশেলফ, বিছানাপত্র, এলইডি লাইট ও সাউন্ড সিস্টেম।",
        achievements: [
          "গ্রামীণ মেধাবী শিক্ষার্থী ওমর ফারুকের বেগম রোকেয়া বিশ্ববিদ্যালয়ে ভর্তি নিশ্চিতকরণ",
          "হিফজখানার সাউন্ড সিস্টেম, ব্যাকআপ এলইডি লাইট, বুকশেলফ ও বিছানাপত্র স্থাপন",
          "এসএসসি ২০২০ ব্যাচের সহপাঠীদের সাথে এতিম শিশুদের ইফতার ও ঈদ উপহার আয়োজন",
        ],
      },
      shelter: {
        name: "নিরাপদ আবাসন ও স্যানিটেশন",
        tagline: "পুকুরপাড়ের ঘর মজবুতকরণ, ঢেউটিনের চাল পুনর্নির্মাণ এবং ঘেরা স্যানিটারি ল্যাট্রিন।",
        achievements: [
          "তারা বানুর পুকুরপাড়ের বসতঘর রক্ষা ও স্বাস্থ্যসম্মত পাকা ল্যাট্রিন নির্মাণ",
          "প্রবীণ বিধবা রাহেলা চাচীর জন্য টেকসই ঢেউটিনের নতুন ঘর নির্মাণ",
          "রেশনা বেগমের পরিবারের ভেঙে পড়া বারান্দা ও চাল পুনর্নির্মাণ",
        ],
      },
      ramadan: {
        name: "রমজান ও যাকাত তহবিল",
        tagline: "পরিবারের সদস্যসংখ্যা অনুযায়ী যাকাত খাদ্য রেশন ও শোকাহত পরিবারের মাসিক ভাতা।",
        achievements: [
          "খেজুর, প্রোটিন, খাবার স্যালাইন ও নতুন পোশাকসহ ২০ পদের পূর্ণাঙ্গ রমজান প্যাকেজ",
          "পাইকারি বাজারের সাশ্রয়কৃত অর্থ শোকাহত ও অক্ষম উপার্জনক্ষম পরিবারের মাসিক ভাতায় রূপান্তর",
          "পাবলিক লেজারে প্রতিটি খাতের হিসাবসহ ১০০% পৃথক যাকাত তহবিল ব্যবস্থাপনা",
        ],
      },
    },
  },
  ar: {
    explorePillar: "استكشاف محور الأثر ←",
    raised: "إجمالي التبرعات",
    spent: "المنصرف الميداني",
    anchorCase: "دراسة حالة موثقة",
    readAudit: "فحص تقرير التدقيق",
    pillarBtn: "نظرة عامة على المحور",
    tabs: {
      winter: {
        name: "الشتاء والمرونة المناخية",
        tagline: "بطانيات حرارية ثقيلة وسلال شتوية في مناطق موجات البرد الشمالية.",
        achievements: [
          "تحقق ميداني منزلي للأسر الأشد فقراً قبل موجات الصقيع في يناير",
          "شراء مباشر بالجملة دون أي عمولات أو وسطاء",
          "تغطية جميع تكاليف النقل والخدمات اللوجستية شخصياً من قبل المؤسسين",
        ],
      },
      education: {
        name: "التعليم والمدارس المجتمعية",
        tagline: "منح التسجيل الجامعي، خزائن الكتب، الفرش، إضاءة LED، وأنظمة الصوت.",
        achievements: [
          "تأمين مقعد الطالب المتفوق عمر فاروق في جامعة بيغوم روكيا الحكومية",
          "تجهيز قاعات التحفيظ بأنظمة صوتية وإضاءة احتياطية وخزائن كتب خشبية",
          "تنظيم إفطار وهدايا العيد للأيتام بالتعاون مع دفعة 2020",
        ],
      },
      shelter: {
        name: "المأوى الآمن والصرف الصحي",
        tagline: "تثبيت المنازل الريفية، أسقف الصفيح المجلفن، والمراحيض الصحية المغلقة.",
        achievements: [
          "تثبيت منزل تارا بانو وبناء مرحاض صحي خرساني آمن",
          "تشييد منزل متين مسقوف بالصفيح للأرملة المسنة راحلة تشاتشي",
          "إعادة تأهيل السقف الخلفي المنهار لأسرة ريشنا بيغوم",
        ],
      },
      ramadan: {
        name: "رمضان والزكاة المباشرة",
        tagline: "حصص غذائية رمضانية معايرة، رواتب شهرية للأرامل، وتكافل طارئ.",
        achievements: [
          "تصميم طرود عائلية من 20 صنفاً تشمل التمر والبروتين وأملاح الإماهة والملابس",
          "توجيه وفورات الشراء بالجملة إلى إعانات شهرية للأسر المفجوعة",
          "فصل كامل لأموال الزكاة بنسبة 100% وفق مبدأ التمليك الشرعي",
        ],
      },
    },
  },
  es: {
    explorePillar: "Explorar Pilar →",
    raised: "Total Recaudado",
    spent: "Desembolso Directo",
    anchorCase: "Caso Auditado",
    readAudit: "Ver Auditoría",
    pillarBtn: "Resumen del Pilar",
    tabs: {
      winter: {
        name: "Invierno y Clima",
        tagline: "Mantas térmicas de alto gramaje y alimentos en zonas afectadas por olas de frío.",
        achievements: [
          "Verificación puerta a puerta antes de las heladas de enero",
          "Compra mayorista directa sin intermediarios",
          "Transporte cubierto personalmente por los cofundadores",
        ],
      },
      education: {
        name: "Educación y Escuelas",
        tagline: "Becas de matrícula universitaria, estanterías, iluminación LED y audio.",
        achievements: [
          "Matrícula universitaria asegurada a tiempo para el estudiante rural Omar Faruk",
          "Mejora de iluminación LED, estanterías de madera y sonido en aulas rurales",
          "Jornada de Iftar y obsequios para huérfanos junto a exalumnos SSC 2020",
        ],
      },
      shelter: {
        name: "Vivienda y Saneamiento",
        tagline: "Estabilización de viviendas rurales, techos de zinc y letrinas sanitarias.",
        achievements: [
          "Estabilización de vivienda y baño sanitario cerrado para Tara Banu",
          "Construcción completa de vivienda segura para la viuda anciana Rahela Chachi",
          "Reparación estructural de techo para el hogar de Reshna Begum",
        ],
      },
      ramadan: {
        name: "Ramadán y Zakat",
        tagline: "Raciones familiares calibradas de Zakat y estipendios mensuales.",
        achievements: [
          "Paquetes familiares de 20 artículos con alimentos básicos, sales ORS y ropa",
          "Ahorros mayoristas redirigidos a estipendios para familias en duelo",
          "Segregación del 100% del Zakat con contabilidad pública",
        ],
      },
    },
  },
  fr: {
    explorePillar: "Explorer le Pilier →",
    raised: "Total Collecté",
    spent: "Décaissé sur le Terrain",
    anchorCase: "Étude de Cas",
    readAudit: "Voir l'Audit",
    pillarBtn: "Aperçu du Pilier",
    tabs: {
      winter: {
        name: "Hiver & Climat",
        tagline: "Couvertures thermiques épaisses et colis d'hiver dans les zones froides du nord.",
        achievements: [
          "Vérification porte-à-porte des foyers vulnérables avant les vagues de froid",
          "Achat direct en gros sans aucun intermédiaire",
          "Frais de transport intégralement payés par les cofondateurs",
        ],
      },
      education: {
        name: "Éducation & Écoles",
        tagline: "Bourses d'inscription universitaire, bibliothèques, éclairage LED et sonorisation.",
        achievements: [
          "Inscription universitaire publique sauvée pour le boursier rural Omar Faruk",
          "Installation d'éclairage LED, d'étagères en bois et de sonorisation scolaire",
          "Iftar et cadeaux de l'Aïd pour orphelins avec la promotion SSC 2020",
        ],
      },
      shelter: {
        name: "Habitat & Assainissement",
        tagline: "Stabilisation de maisons rurales, toits en tôle et latrines sanitaires fermées.",
        achievements: [
          "Stabilisation de la maison de Tara Banu et latrine sanitaire en béton",
          "Construction complète d'une maison durable pour Rahela Chachi",
          "Réhabilitation de toiture pour le foyer de Reshna Begum",
        ],
      },
      ramadan: {
        name: "Ramadan & Zakat",
        tagline: "Colis alimentaires Zakat calibrés et allocations familiales mensuelles.",
        achievements: [
          "Colis familiaux de 20 articles incluant dattes, protéines, SRO et vêtements",
          "Économies de gros réaffectées aux allocations des familles endeuillées",
          "Séparation stricte à 100% des fonds Zakat sur le grand livre public",
        ],
      },
    },
  },
  zh: {
    explorePillar: "查看领域详情 →",
    raised: "累计筹款",
    spent: "一线直达支出",
    anchorCase: "代表性审计案例",
    readAudit: "查看审计报告",
    pillarBtn: "领域概览",
    tabs: {
      winter: {
        name: "寒冬救援与气候韧性",
        tagline: "为孟加拉北部寒潮地区提供高克重保暖毛毯与冬季口粮。",
        achievements: [
          "一月寒潮前逐户走访核实贫困家庭名单",
          "批发市场直采保暖物资，零中间商差价",
          "所有运输与差旅费用由联合创始人个人承担",
        ],
      },
      education: {
        name: "教育机会与乡村学堂",
        tagline: "公立大学入学应急助学金、木质书架、床铺、LED 照明与音响系统。",
        achievements: [
          "48 小时内筹集学费帮助农村学子 Omar Faruk 顺利入读公立大学",
          "升级乡村学堂应急 LED 照明、书架、睡垫与扩音设备",
          "联合 SSC 2020 届校友为孤儿举办开斋晚宴并发放节日新衣",
        ],
      },
      shelter: {
        name: "安全住房与卫生设施",
        tagline: "池塘岸坡房屋加固、波纹铁皮屋顶重建与封闭式卫生厕所。",
        achievements: [
          "加固 Tara Banu 池塘边受损房屋并建成混凝土环板卫生厕所",
          "为高龄寡妇 Rahela Chachi 重建坚固防雨铁皮住宅",
          "修复 Reshna Begum 家庭坍塌的后院屋顶走廊",
        ],
      },
      ramadan: {
        name: "斋月口粮与天课互助",
        tagline: "按家庭规模精准配比的斋月天课粮食包与丧偶家庭月度生活津贴。",
        achievements: [
          "配置含椰枣、主食蛋白、口服补液盐与新衣的 20 件套家庭大礼包",
          "将批发采购结余全额转入困难家庭多月生活补助专户",
          "严格执行 100% 天课专款专用与公开账本逐项核查",
        ],
      },
    },
  },
  hi: {
    explorePillar: "पिलर हब देखें →",
    raised: "कुल एकत्र राशि",
    spent: "प्रत्यक्ष वितरण",
    anchorCase: "प्रमुख ऑडिट केस",
    readAudit: "ऑडिट रिपोर्ट देखें",
    pillarBtn: "पिलर विवरण",
    tabs: {
      winter: {
        name: "शीतकालीन राहत एवं जलवायु",
        tagline: "उत्तरी शीतलहर क्षेत्रों में गर्म कंबल और शीतकालीन राशन वितरण।",
        achievements: [
          "जनवरी की ठंड से पहले घर-घर जाकर जरूरतमंद परिवारों का सत्यापन",
          "बिना किसी बिचौलिए के सीधे थोक बाजार से कंबल खरीद",
          "परिवहन और यात्रा का पूरा खर्च सह-संस्थापकों द्वारा निजी तौर पर वहन",
        ],
      },
      education: {
        name: "शिक्षा एवं ग्रामीण मदरसे",
        tagline: "विश्वविद्यालय प्रवेश सहायता, बुकशेल्फ़, बिस्तर, एलईडी लाइट और साउंड सिस्टम।",
        achievements: [
          "ग्रामीण मेधावी छात्र उमर फारूक का सार्वजनिक विश्वविद्यालय प्रवेश सुरक्षित किया",
          "अध्ययन कक्षों में बैकअप एलईडी लाइट, लकड़ी की अलमारी और साउंड सिस्टम लगाया",
          "एसएससी 2020 बैच के साथ अनाथ बच्चों के लिए इफ़्तार और ईद उपहार अभियान",
        ],
      },
      shelter: {
        name: "सुरक्षित आवास एवं स्वच्छता",
        tagline: "तालाब किनारे मकान सुदृढ़ीकरण, टिन की छत और बंद सैनिटरी शौचालय।",
        achievements: [
          "तारा बानू के घर की मरम्मत और सुरक्षित रिंग-स्लैब शौचालय का निर्माण",
          "बुजुर्ग विधवा रहेला चाची के लिए नए टिन-शेड मकान का निर्माण",
          "रेशना बेगम के परिवार के क्षतिग्रस्त बरामदे की छत का पुनर्निर्माण",
        ],
      },
      ramadan: {
        name: "रमज़ान एवं ज़कात सहायता",
        tagline: "परिवार के आकार के अनुसार ज़कात राशन पैकेज और मासिक पारिवारिक सहायता।",
        achievements: [
          "खजूर, प्रोटीन, ओआरएस और कपड़ों सहित 20 वस्तुओं का पारिवारिक पैकेज",
          "थोक खरीद से बची राशि को शोकाकुल परिवारों के मासिक भत्ते में लगाया",
          "सार्वजनिक लेजर पर 100% ज़कात पृथक्करण और पारदर्शी हिसाब",
        ],
      },
    },
  },
  pt: {
    explorePillar: "Explorar Pilar →",
    raised: "Total Arrecadado",
    spent: "Aplicado em Campo",
    anchorCase: "Caso Auditado",
    readAudit: "Ver Auditoria",
    pillarBtn: "Visão do Pilar",
    tabs: {
      winter: {
        name: "Inverno e Clima",
        tagline: "Cobertores térmicos pesados e cestas de inverno em zonas de frio intenso.",
        achievements: [
          "Verificação porta a porta antes das ondas de frio de janeiro",
          "Compra direta no atacado sem taxas de intermediários",
          "Transporte pago integralmente pelos cofundadores",
        ],
      },
      education: {
        name: "Educação e Escolas",
        tagline: "Bolsas de matrícula universitária, estantes, iluminação LED e som.",
        achievements: [
          "Matrícula garantida na universidade pública para o estudante rural Omar Faruk",
          "Instalação de iluminação LED, estantes de madeira e áudio em salas rurais",
          "Jantar de Iftar e presentes de Eid para órfãos com a turma SSC 2020",
        ],
      },
      shelter: {
        name: "Moradia e Saneamento",
        tagline: "Estabilização de casas rurais, telhados metálicos e banheiros sanitários.",
        achievements: [
          "Estabilização residencial e banheiro sanitário fechado para Tara Banu",
          "Construção completa de casa segura para a viúva idosa Rahela Chachi",
          "Reforma estrutural de telhado para a família de Reshna Begum",
        ],
      },
      ramadan: {
        name: "Ramadã e Zakat",
        tagline: "Cestas alimentares Zakat calibradas e auxílio mensal a famílias enlutadas.",
        achievements: [
          "Cestas familiares de 20 itens com alimentos, sais de hidratação e roupas",
          "Economias do atacado redirecionadas para pensões mensais verificadas",
          "Segregação de 100% do Zakat com prestação de contas pública",
        ],
      },
    },
  },
};

const BASE_CATEGORIES = [
  {
    id: "winter" as const,
    pillarUrl: "/impact/climate-resilience-housing",
    icon: Snowflake,
    raised: 174463,
    spent: 175503,
    stats: [
      { label: "Warmth Kits", value: "271", description: "Sirajganj & Moulvibazar" },
      { label: "Blankets", value: "35+", description: "High-GSM thermal" },
      { label: "Hubs", value: "2", description: "Rajshahi & Sylhet" },
    ],
    featuredProject: {
      name: "#16 Project Winter 2025",
      slug: "project-winter-2025",
      description: "151 winter packages + 35 blankets in Sirajganj and 50 packages in Moulvibazar.",
    },
  },
  {
    id: "education" as const,
    pillarUrl: "/impact/community-development-education",
    icon: BookOpen,
    raised: 117100,
    spent: 117550,
    stats: [
      { label: "Campaigns", value: "7", description: "Sirajganj & Kushtia" },
      { label: "Admission", value: "BRUR", description: "48h merit rescue" },
      { label: "Upgrades", value: "LED + PA", description: "Study hall capex" },
    ],
    featuredProject: {
      name: "#04 Omar Faruk Enrollment",
      slug: "omar-faruk-university-enrollment",
      description: "Emergency enrollment bridge grant securing admission at Begum Rokeya University.",
    },
  },
  {
    id: "shelter" as const,
    pillarUrl: "/impact/health-sanitation-wellbeing",
    icon: HomeIcon,
    raised: 91190,
    spent: 91760,
    stats: [
      { label: "Homes", value: "3", description: "Moulvibazar & Sirajganj" },
      { label: "WASH", value: "Ring-Slab", description: "Enclosed sanitation" },
      { label: "Privacy", value: "100%", description: "Dignity Charter" },
    ],
    featuredProject: {
      name: "#11 Tara Banu Shelter & WASH",
      slug: "tara-banu-house-repair-sanitary-toilet",
      description: "Structural floor and foundation stabilization paired with a hygienic latrine.",
    },
  },
  {
    id: "ramadan" as const,
    pillarUrl: "/impact/economic-empowerment-mutual-aid",
    icon: HeartHandshake,
    raised: 382533,
    spent: 292733,
    stats: [
      { label: "Cycles", value: "2025-26", description: "Day-1 delivery" },
      { label: "Packs", value: "৳3,350", description: "20-item Big Ration" },
      { label: "Stipends", value: "12-Mo", description: "Bereaved households" },
    ],
    featuredProject: {
      name: "#18 Project Ramadan 2026",
      slug: "project-ramadan-2026",
      description: "৳85,800 Zakat food & clothing distribution on Day 1 of Ramadan in Sirajganj.",
    },
  },
];

export default function InteractiveStats({ locale = "en" }: { locale?: LocaleCode }) {
  const [activeId, setActiveId] = useState<"winter" | "education" | "shelter" | "ramadan">("winter");
  const copy = STATS_I18N[locale] || STATS_I18N.en;

  return (
    <div className="space-y-8">
      <div role="tablist" aria-label="Portfolio categories" className="flex flex-wrap justify-center gap-2">
        {BASE_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const active = cat.id === activeId;
          const tCat = copy.tabs[cat.id];
          return (
            <button
              key={cat.id}
              role="tab"
              id={`tab-${cat.id}`}
              aria-selected={active}
              aria-controls={`panel-${cat.id}`}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`px-4 py-2.5 rounded-full button-sm flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                active
                  ? "bg-[var(--ink-primary)] text-[var(--surface-card)] shadow-sm"
                  : "surface-card text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tCat.name}</span>
            </button>
          );
        })}
      </div>

      {BASE_CATEGORIES.map((cat) => {
        const isVisible = cat.id === activeId;
        const tCat = copy.tabs[cat.id];
        return (
          <div
            key={cat.id}
            role="tabpanel"
            id={`panel-${cat.id}`}
            aria-labelledby={`tab-${cat.id}`}
            hidden={!isVisible}
            className={
              isVisible
                ? "surface-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                : "sr-only"
            }
          >
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Link
                    href={localizeHref(cat.pillarUrl, locale)}
                    className="caption-3 text-[var(--accent-emerald)] hover:underline"
                  >
                    {copy.explorePillar}
                  </Link>
                </div>
                <h2 className="heading-4 text-[var(--ink-primary)]">{tCat.name}</h2>
                <p className="body-3 text-[var(--ink-secondary)] mt-2">{tCat.tagline}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {cat.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-4"
                  >
                    <span className="caption-4 text-[var(--ink-tertiary)] block">{s.label}</span>
                    <span className="title-1 font-mono text-[var(--ink-primary)] mt-1 block" dir="ltr">
                      {s.value}
                    </span>
                    <span className="caption-5 text-[var(--ink-secondary)] mt-1 block">
                      {s.description}
                    </span>
                  </div>
                ))}
              </div>

              <ul className="space-y-2.5">
                {tCat.achievements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 body-6 text-[var(--ink-secondary)]">
                    <Check className="h-4 w-4 text-[var(--accent-emerald)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4 pb-5 border-b border-[var(--border-subtle)]">
                <div>
                  <span className="caption-4 text-[var(--ink-tertiary)] block">{copy.raised}</span>
                  <span className="title-1 font-mono text-[var(--ink-primary)] mt-1 block" dir="ltr">
                    ৳{cat.raised.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="caption-4 text-[var(--ink-tertiary)] block">{copy.spent}</span>
                  <span className="title-1 font-mono text-[var(--accent-emerald)] mt-1 block" dir="ltr">
                    ৳{cat.spent.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="caption-4 text-[var(--ink-tertiary)]">{copy.anchorCase}</span>
                <h3 className="title-2 text-[var(--ink-primary)]">{cat.featuredProject.name}</h3>
                <p className="caption-2 text-[var(--ink-secondary)]">
                  {cat.featuredProject.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={localizeHref(`/projects/${cat.featuredProject.slug}`, locale)}
                  className="button-sm px-4 py-2.5 rounded-xl bg-[var(--ink-primary)] text-[var(--surface-card)] inline-flex items-center gap-1.5"
                >
                  <span>{copy.readAudit}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={localizeHref(cat.pillarUrl, locale)}
                  className="button-sm px-4 py-2.5 rounded-xl border border-[var(--border-strong)] text-[var(--ink-primary)] inline-flex items-center gap-1.5"
                >
                  {copy.pillarBtn}
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
