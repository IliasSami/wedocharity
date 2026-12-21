import type { LocaleCode } from "./config";

export interface AuditScenario {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  proofUrl: string;
  proofLabel: string;
}

export interface WitnessNote {
  role: string;
  context: string;
  quote: string;
  verificationTag: string;
  campaignHref: string;
  campaignLabel: string;
}

export interface MediaProofStrings {
  watchFieldVideo: string;
  openOnYoutube: string;
  fbTitle: string;
  fbDesc: string;
  gbpTitle: string;
  gbpDesc: string;
  showMap: string;
  hideMap: string;
  addressShort: string;
  mapIframeTitle: string;
  playAriaPrefix: string;
}

export const AUDIT_SCENARIOS_BY_LOCALE: Record<LocaleCode, AuditScenario[]> = {
  en: [
    {
      id: "zakat-cut",
      question:
        "If a donor contributes ৳10,000 BDT in Zakat through We Do Charity via bKash, how much reaches verified impoverished households?",
      options: [
        "৳8,750 BDT (after a standard 12.5% collector deduction)",
        "৳9,815 BDT (after deducting the 1.85% mobile cash-out fee)",
        "৳10,000 BDT (100% reaches recipients; founders cover cash-out and hosting privately)",
      ],
      correctIndex: 2,
      explanation:
        "Under Charter Article I, co-founders personally absorb every bKash/Nagad cash-out charge, hosting bill, and travel expense so 100% of the ৳10,000 reaches Zakat-eligible families.",
      proofUrl: "/zakat",
      proofLabel: "Verify Zakat Policy",
    },
    {
      id: "shelter-wash",
      question:
        "What durable physical outcome did ৳27,140 BDT deliver in Campaign #11 (Tara Banu's household near Moulvibazar)?",
      options: [
        "Temporary plastic tarpaulins for one monsoon week",
        "Pond-bank erosion stabilization with cement posts, floor sealing, and an enclosed sanitary toilet",
        "Administrative feasibility study report only",
      ],
      correctIndex: 1,
      explanation:
        "Direct local hardware procurement and village carpentry stabilized Tara Banu's eroding pond-bank home and installed a private concrete ring-slab sanitary latrine.",
      proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
      proofLabel: "Inspect Campaign #11",
    },
    {
      id: "surplus-governance",
      question:
        "When wholesale bazar sourcing in Ramadan 2026 saved funds below retail estimates, where did the unspent ৳27,840 BDT go?",
      options: [
        "Reallocated into multi-month sustenance stipends for a bereaved driver's widow and an injured van-puller's family",
        "Used for paid social media advertisements",
        "Retained as executive bonuses",
      ],
      correctIndex: 0,
      explanation:
        "Wholesale surpluses never enter overhead; Campaign #18 publicly logged and redirected the savings into recurring stipends for verified vulnerable households.",
      proofUrl: "/projects/project-ramadan-2026",
      proofLabel: "Inspect Campaign #18",
    },
    {
      id: "dignity-charter",
      question:
        "Why does We Do Charity avoid close-up photographs of grieving widows or children holding food sacks?",
      options: [
        "Lack of smartphones in field districts",
        "Our Beneficiary Dignity Charter prohibits exploitative imagery and relies on invoices and structural proof instead",
        "No field visits were conducted",
      ],
      correctIndex: 1,
      explanation:
        "Protecting a rural family's honor in their village is non-negotiable. Impact is proven via itemized shop vouchers, wide-angle structural frames, and dual-founder reconciliation.",
      proofUrl: "/about/governance",
      proofLabel: "Read Dignity Charter",
    },
  ],
  bn: [
    {
      id: "zakat-cut",
      question:
        "একজন দাতা বিকাশের মাধ্যমে উই ডু চ্যারিটিতে ৳১০,০০০ টাকা যাকাত দিলে উপকারভোগী পরিবারের হাতে কত টাকা পৌঁছায়?",
      options: [
        "৳৮,৭৫০ টাকা (১২.৫% ব্যবস্থাপনা কর্তনের পর)",
        "৳৯,৮১৫ টাকা (১.৮৫% ক্যাশ-আউট ফি কাটার পর)",
        "সম্পূর্ণ ৳১০,০০০ টাকা (ক্যাশ-আউট ও পরিচালনা ব্যয় প্রতিষ্ঠাতারা ব্যক্তিগত তহবিল থেকে বহন করেন)",
      ],
      correctIndex: 2,
      explanation:
        "সনদের ১ম অনুচ্ছেদ অনুযায়ী সহ-প্রতিষ্ঠাতারা বিকাশ/নগদ ক্যাশ-আউট চার্জ, হোস্টিং এবং যাতায়াত ব্যয় নিজেরা বহন করেন, ফলে যাকাতের শতভাগ ৳১০,০০০ টাকাই উপকারভোগীর হাতে পৌঁছায়।",
      proofUrl: "/zakat",
      proofLabel: "যাকাত নীতিমালা দেখুন",
    },
    {
      id: "shelter-wash",
      question:
        "মৌলভীবাজারের কাছে তারা বানুর পরিবারের ক্যাম্পেইন #১১-এ ৳২৭,১৪০ টাকায় কী স্থায়ী অবকাঠামো নির্মিত হয়েছিল?",
      options: [
        "এক সপ্তাহের জন্য অস্থায়ী প্লাস্টিক ত্রিপল",
        "পুকুরপাড়ের ভাঙন রোধে সিমেন্টের খুঁটি, মেঝে মেরামত এবং একটি পাকা স্যানিটারি টয়লেট",
        "শুধুমাত্র প্রশাসনিক জরিপ প্রতিবেদন",
      ],
      correctIndex: 1,
      explanation:
        "স্থানীয় বাজার থেকে সরাসরি নির্মাণসামগ্রী ক্রয় ও মিস্ত্রিদের মাধ্যমে তারা বানুর ভাঙনকবলিত ঘরটি মজবুত করা হয় এবং নিরাপদ রিং-স্ল্যাব স্যানিটারি ল্যাট্রিন স্থাপন করা হয়।",
      proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
      proofLabel: "ক্যাম্পেইন #১১ দেখুন",
    },
    {
      id: "surplus-governance",
      question:
        "রমজান ২০২৬-এ পাইকারি ক্রয়ের ফলে সাশ্রয় হওয়া উদ্বৃত্ত ৳২৭,৮৪০ টাকা কোথায় ব্যবহৃত হয়েছিল?",
      options: [
        "একজন প্রয়াত চালকের বিধবা স্ত্রী এবং আহত ভ্যানচালকের পরিবারের বহু-মাসিক ভাতায় পুনর্বণ্টন করা হয়",
        "সোশ্যাল মিডিয়া বিজ্ঞাপনে ব্যয় করা হয়",
        "প্রশাসনিক বোনাস হিসেবে রাখা হয়",
      ],
      correctIndex: 0,
      explanation:
        "পাইকারি ক্রয়ের উদ্বৃত্ত কখনোই পরিচালনা খাতে যায় না; ক্যাম্পেইন #১৮-এর লেজারে তা প্রকাশ্যে নথিভুক্ত করে অসহায় পরিবারের মাসিক সহায়তায় যুক্ত করা হয়েছে।",
      proofUrl: "/projects/project-ramadan-2026",
      proofLabel: "ক্যাম্পেইন #১৮ দেখুন",
    },
    {
      id: "dignity-charter",
      question:
        "উই ডু চ্যারিটি কেন ত্রাণের বস্তা হাতে অসহায় মানুষ বা শিশুদের ক্লোজ-আপ ছবি প্রকাশ করে না?",
      options: [
        "মাঠ পর্যায়ে ক্যামেরার অভাব",
        "আমাদের মর্যাদা সনদ (Dignity Charter) অমর্যাদাকর ছবি নিষিদ্ধ করে এবং পাকা রসিদ ও অবকাঠামোগত প্রমাণের ওপর নির্ভর করে",
        "মাঠ পরিদর্শন না করার কারণে",
      ],
      correctIndex: 1,
      explanation:
        "গ্রামীণ সমাজে উপকারভোগী পরিবারের আত্মমর্যাদা রক্ষা আমাদের সর্বোচ্চ অঙ্গীকার। দোকানের ভাউচার, অবকাঠামোর ছবি ও দ্বৈত অডিটের মাধ্যমে স্বচ্ছতা প্রমাণ করা হয়।",
      proofUrl: "/about/governance",
      proofLabel: "মর্যাদা সনদ পড়ুন",
    },
  ],
  ar: [
    {
      id: "zakat-cut",
      question:
        "إذا تبرع محسن بمبلغ 10,000 تاكا بنغلاديشية كزكاة عبر We Do Charity، فكم يصل فعلياً إلى الأسر المستحقة؟",
      options: [
        "8,750 تاكا (بعد خصم 12.5% نفقات إدارية تقليدية)",
        "9,815 تاكا (بعد خصم 1.85% رسوم السحب الإلكتروني)",
        "10,000 تاكا كاملة (100% تصل للمستحقين؛ يتحمل المؤسسون رسوم السحب والتشغيل من مالهم الخاص)",
      ],
      correctIndex: 2,
      explanation:
        "بموجب المادة الأولى من الميثاق، يتحمل المؤسسون المشاركون جميع رسوم السحب والاستضافة والتنقل شخصياً ليصل 100% من مال الزكاة إلى الأسر المستحقة.",
      proofUrl: "/zakat",
      proofLabel: "تحقق من سياسة الزكاة",
    },
    {
      id: "shelter-wash",
      question:
        "ما الأثر العمراني الدائم الذي حققته ميزانية 27,140 تاكا في الحملة رقم #11 (أسرة تارا بانو في مولفيبازار)؟",
      options: [
        "أغطية بلاستيكية مؤقتة لأسبوع واحد",
        "تثبيت المنزل بأعمدة إسمنتية وإصلاح الأرضية وبناء مرحاض صحي مغلق",
        "تقرير دراسة جدوى إدارية فقط",
      ],
      correctIndex: 1,
      explanation:
        "عبر الشراء المباشر لمواد البناء والنجارة المحلية، تم تثبيت منزل الأسرة وبناء مرحاض صحي خرساني خاص يحفظ الكرامة.",
      proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
      proofLabel: "استعرض الحملة #11",
    },
    {
      id: "surplus-governance",
      question:
        "عندما وفّر الشراء بالجملة في رمضان 2026 فائضاً قدره 27,840 تاكا، أين ذهب هذا المبلغ؟",
      options: [
        "أُعيد توجيهه بالكامل كإعانات شهرية لأرملة سائق متوفى وأسرة سائق عربة مصاب",
        "أُنفق على إعلانات منصات التواصل",
        "احتُفظ به كمكافآت إدارية",
      ],
      correctIndex: 0,
      explanation:
        "لا يدخل أي فائض في النفقات الإدارية؛ وثّقت الحملة #18 الفائض علناً وحوّلته إلى إعانات معيشية مستمرة للأسر المتضررة.",
      proofUrl: "/projects/project-ramadan-2026",
      proofLabel: "استعرض الحملة #18",
    },
    {
      id: "dignity-charter",
      question:
        "لماذا تتجنب We Do Charity نشر صور مقربة للأرامل أو الأطفال وهم يحملون أكياس المساعدات؟",
      options: [
        "عدم توفر هواتف ذكية في المناطق الريفية",
        "ميثاق كرامة المستفيدين يحظر التصوير الاستغلالي ويعتمد على الفواتير وتوثيق البنية التحتية",
        "عدم إجراء زيارات ميدانية",
      ],
      correctIndex: 1,
      explanation:
        "حفظ كرامة الأسرة في قريتها مبدأ لا يقبل المساومة، ويتم إثبات الأثر عبر الفواتير التفصيلية وتوثيق المنشآت والمطابقة المزدوجة.",
      proofUrl: "/about/governance",
      proofLabel: "اقرأ ميثاق الكرامة",
    },
  ],
  es: [
    {
      id: "zakat-cut",
      question:
        "Si un donante aporta ৳10,000 BDT de Zakat por bKash mediante We Do Charity, ¿cuánto llega a familias verificadas?",
      options: [
        "৳8,750 BDT (tras una deducción estándar del 12.5%)",
        "৳9,815 BDT (tras descontar el 1.85% de retiro móvil)",
        "৳10,000 BDT (el 100% llega; los fundadores pagan el retiro y el hosting)",
      ],
      correctIndex: 2,
      explanation:
        "Según el Artículo I de la Carta, los cofundadores asumen personalmente cada cargo de bKash/Nagad, hosting y viaje para que el 100% llegue a familias elegibles.",
      proofUrl: "/zakat",
      proofLabel: "Verificar Política Zakat",
    },
    {
      id: "shelter-wash",
      question:
        "¿Qué resultado físico duradero entregaron ৳27,140 BDT en la Campaña #11 (hogar de Tara Banu en Moulvibazar)?",
      options: [
        "Lonas plásticas temporales para una semana de monzón",
        "Estabilización de la orilla con postes de cemento, sellado del suelo y letrina sanitaria cerrada",
        "Solo un informe de factibilidad administrativa",
      ],
      correctIndex: 1,
      explanation:
        "La compra local de materiales y carpintería estabilizó la vivienda junto al estanque e instaló una letrina sanitaria de hormigón.",
      proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
      proofLabel: "Ver Campaña #11",
    },
    {
      id: "surplus-governance",
      question:
        "Cuando la compra mayorista en Ramadán 2026 ahorró ৳27,840 BDT bajo el presupuesto minorista, ¿adónde fueron?",
      options: [
        "Se reasignaron a estipendios mensuales para la viuda de un conductor y la familia de un transportista herido",
        "Se gastaron en anuncios pagados en redes sociales",
        "Se retuvieron como bonos ejecutivos",
      ],
      correctIndex: 0,
      explanation:
        "Los excedentes mayoristas nunca entran en gastos administrativos; la Campaña #18 los redirigió públicamente a estipendios recurrentes.",
      proofUrl: "/projects/project-ramadan-2026",
      proofLabel: "Ver Campaña #18",
    },
    {
      id: "dignity-charter",
      question:
        "¿Por qué We Do Charity evita primeros planos de viudas afligidas o niños sosteniendo sacos de comida?",
      options: [
        "Falta de teléfonos en distritos de campo",
        "Nuestra Carta de Dignidad prohíbe imágenes explotadoras y usa facturas y pruebas estructurales",
        "No se realizaron visitas de campo",
      ],
      correctIndex: 1,
      explanation:
        "Proteger el honor familiar en su aldea es innegociable. El impacto se prueba mediante comprobantes detallados y conciliación dual.",
      proofUrl: "/about/governance",
      proofLabel: "Leer Carta de Dignidad",
    },
  ],
  fr: [
    {
      id: "zakat-cut",
      question:
        "Si un donateur verse ৳10,000 BDT de Zakat via bKash sur We Do Charity, quel montant atteint les foyers vérifiés ?",
      options: [
        "৳8,750 BDT (après une déduction habituelle de 12,5 %)",
        "৳9,815 BDT (après 1,85 % de frais de retrait mobile)",
        "৳10,000 BDT (100 % parvient ; les fondateurs paient retraits et hébergement)",
      ],
      correctIndex: 2,
      explanation:
        "Conformément à l'Article I de la Charte, les cofondateurs financent personnellement tous les frais bKash/Nagad, l'hébergement et les déplacements.",
      proofUrl: "/zakat",
      proofLabel: "Vérifier la Politique Zakat",
    },
    {
      id: "shelter-wash",
      question:
        "Quel résultat durable ৳27,140 BDT ont-ils financé lors de la Campagne #11 (foyer de Tara Banu à Moulvibazar) ?",
      options: [
        "Des bâches plastiques temporaires pour une semaine",
        "Stabilisation de berge avec poteaux en ciment, sol scellé et latrine sanitaire fermée",
        "Uniquement un rapport administratif de faisabilité",
      ],
      correctIndex: 1,
      explanation:
        "L'achat local de matériaux et la charpente villageoise ont consolidé la maison et construit une latrine sanitaire en béton.",
      proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
      proofLabel: "Inspecter Campagne #11",
    },
    {
      id: "surplus-governance",
      question:
        "Lorsque les achats de gros du Ramadan 2026 ont dégagé ৳27,840 BDT d'économies, où cet excédent est-il allé ?",
      options: [
        "Réalloué en allocations mensuelles pour la veuve d'un chauffeur et la famille d'un conducteur blessé",
        "Investi dans la publicité sur les réseaux sociaux",
        "Conservé en primes de direction",
      ],
      correctIndex: 0,
      explanation:
        "Les surplus ne rejoignent jamais les frais généraux ; la Campagne #18 les a redirigés publiquement vers des ménages vulnérables.",
      proofUrl: "/projects/project-ramadan-2026",
      proofLabel: "Inspecter Campagne #18",
    },
    {
      id: "dignity-charter",
      question:
        "Pourquoi We Do Charity évite-t-elle les gros plans de veuves en larmes ou d'enfants portant des sacs de riz ?",
      options: [
        "Absence de téléphones sur le terrain",
        "Notre Charte de Dignité interdit l'imagerie exploitative et privilégie factures et preuves structurelles",
        "Aucune visite de terrain n'a eu lieu",
      ],
      correctIndex: 1,
      explanation:
        "Préserver la dignité des familles rurales est non négociable. L'impact repose sur des factures détaillées et une double vérification.",
      proofUrl: "/about/governance",
      proofLabel: "Lire la Charte de Dignité",
    },
  ],
  zh: [
    {
      id: "zakat-cut",
      question:
        "如果捐赠者通过 bKash 向 We Do Charity 捐出 ৳10,000 BDT 天课（Zakat），最终有多少到达核实困难家庭？",
      options: [
        "৳8,750 BDT（扣除常规 12.5% 管理费）",
        "৳9,815 BDT（扣除 1.85% 移动提现手续费）",
        "৳10,000 BDT（100% 到达；提现与服务器费用由创始人私人承担）",
      ],
      correctIndex: 2,
      explanation:
        "根据宪章第一条，联合创始人私人承担所有 bKash/Nagad 提现费、托管费与差旅费，确保 10,000 塔卡全额到达受助家庭。",
      proofUrl: "/zakat",
      proofLabel: "核验天课政策",
    },
    {
      id: "shelter-wash",
      question:
        "项目 #11（莫尔维巴扎尔附近的 Tara Banu 家庭）的 ৳27,140 BDT 交付了什么持久成果？",
      options: [
        "仅维持一周的临时塑料防水布",
        "水泥桩稳固池塘边地基、硬化地面并建成封闭式卫生厕所",
        "仅一份行政可行性研究报告",
      ],
      correctIndex: 1,
      explanation:
        "通过当地直接采购建材与木工施工，稳固了受侵蚀的住宅并新建了私人混凝土环板卫生厕所。",
      proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
      proofLabel: "查看项目 #11",
    },
    {
      id: "surplus-governance",
      question:
        "2026 斋月批发采购节省下 ৳27,840 BDT 后，这笔结余资金去了哪里？",
      options: [
        "全部转入遇难司机遗孀与受伤三轮车夫家庭的数月生活补助",
        "用于社交媒体付费广告投放",
        "作为高管年终奖金留存",
      ],
      correctIndex: 0,
      explanation:
        "批发采购结余绝不进入管理费；项目 #18 已公开记录并定向拨付给困难家庭作为持续补贴。",
      proofUrl: "/projects/project-ramadan-2026",
      proofLabel: "查看项目 #18",
    },
    {
      id: "dignity-charter",
      question:
        "为什么 We Do Charity 避免拍摄悲痛寡妇或儿童手持粮袋的特写照片？",
      options: [
        "现场地区缺少智能手机",
        "《受助者尊严宪章》禁止消费苦难的画面，改用发票与工程结构实证",
        "没有开展实地走访",
      ],
      correctIndex: 1,
      explanation:
        "保护农村家庭在乡里的尊严不容妥协。我们依靠分项收据、广角建筑记录与双创始人复核证明影响力。",
      proofUrl: "/about/governance",
      proofLabel: "阅读尊严宪章",
    },
  ],
  hi: [
    {
      id: "zakat-cut",
      question:
        "यदि कोई दाता bKash के ज़रिए We Do Charity में ৳10,000 BDT ज़कात देता है, तो सत्यापित परिवारों तक कितनी राशि पहुँचती है?",
      options: [
        "৳8,750 BDT (मानक 12.5% कटौती के बाद)",
        "৳9,815 BDT (1.85% मोबाइल कैश-आउट शुल्क कटौती के बाद)",
        "৳10,000 BDT (100% राशि पहुँचती है; कैश-आउट और होस्टिंग संस्थापक स्वयं भरते हैं)",
      ],
      correctIndex: 2,
      explanation:
        "चार्टर अनुच्छेद I के तहत सह-संस्थापक सभी bKash/Nagad शुल्क, होस्टिंग बिल और यात्रा व्यय निजी रूप से वहन करते हैं।",
      proofUrl: "/zakat",
      proofLabel: "ज़कात नीति सत्यापित करें",
    },
    {
      id: "shelter-wash",
      question:
        "अभियान #11 (मौलवीबाज़ार के पास तारा बानू के घर) में ৳27,140 BDT से क्या स्थायी कार्य हुआ?",
      options: [
        "एक सप्ताह के लिए अस्थायी प्लास्टिक तिरपाल",
        "सीमेंट खंभों से तालाब-तट स्थिरीकरण, फ़र्श सीलिंग और बंद स्वच्छ शौचालय",
        "केवल एक प्रशासनिक रिपोर्ट",
      ],
      correctIndex: 1,
      explanation:
        "स्थानीय सामग्री खरीद और कारीगरों ने घर की नींव को स्थिर किया और कंक्रीट रिंग-स्लैब शौचालय बनाया।",
      proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
      proofLabel: "अभियान #11 देखें",
    },
    {
      id: "surplus-governance",
      question:
        "रमज़ान 2026 में थोक खरीद से बचे ৳27,840 BDT का उपयोग कहाँ किया गया?",
      options: [
        "एक दिवंगत चालक की विधवा और घायल वैन चालक के परिवार के बहु-मासिक भत्ते में",
        "सोशल मीडिया विज्ञापनों पर",
        "प्रशासनिक बोनस के रूप में",
      ],
      correctIndex: 0,
      explanation:
        "थोक बचत कभी ओवरहेड में नहीं जाती; अभियान #18 ने इसे पारदर्शी ढंग से जरूरतमंद परिवारों के भत्ते में लगाया।",
      proofUrl: "/projects/project-ramadan-2026",
      proofLabel: "अभियान #18 देखें",
    },
    {
      id: "dignity-charter",
      question:
        "We Do Charity विधवाओं या बच्चों की खाद्य थैले पकड़े क्लोज़-अप तस्वीरें क्यों नहीं छापती?",
      options: [
        "फ़ील्ड में फ़ोन की कमी के कारण",
        "हमारा गरिमा चार्टर शोषणकारी तस्वीरों को रोकता है और रसीदों व निर्माण प्रमाणों पर भरोसा करता है",
        "फ़ील्ड विज़िट न होने के कारण",
      ],
      correctIndex: 1,
      explanation:
        "गाँव में परिवार के सम्मान की रक्षा सर्वोपरि है। प्रभाव को बिल, वाइड-एंगल संरचनात्मक फ़ोटो और दोहरे ऑडिट से सिद्ध किया जाता है।",
      proofUrl: "/about/governance",
      proofLabel: "गरिमा चार्टर पढ़ें",
    },
  ],
  pt: [
    {
      id: "zakat-cut",
      question:
        "Se um doador contribuir ৳10,000 BDT em Zakat via bKash pela We Do Charity, quanto chega às famílias verificadas?",
      options: [
        "৳8,750 BDT (após dedução padrão de 12,5%)",
        "৳9,815 BDT (após taxa móvel de saque de 1,85%)",
        "৳10,000 BDT (100% chega; fundadores cobrem saque e hospedagem)",
      ],
      correctIndex: 2,
      explanation:
        "Pelo Artigo I da Carta, os cofundadores pagam pessoalmente taxas bKash/Nagad, hospedagem e viagens para que 100% chegue aos elegíveis.",
      proofUrl: "/zakat",
      proofLabel: "Verificar Política Zakat",
    },
    {
      id: "shelter-wash",
      question:
        "Qual resultado físico duradouro ৳27,140 BDT entregaram na Campanha #11 (casa de Tara Banu em Moulvibazar)?",
      options: [
        "Lonas plásticas temporárias para uma semana de chuva",
        "Estabilização da margem com pilares de cimento, piso selado e banheiro sanitário fechado",
        "Apenas um relatório administrativo de viabilidade",
      ],
      correctIndex: 1,
      explanation:
        "Compra local de materiais e carpintaria estabilizaram a casa junto ao açude e instalaram uma latrina sanitária de concreto.",
      proofUrl: "/projects/tara-banu-house-repair-sanitary-toilet",
      proofLabel: "Inspecionar Campanha #11",
    },
    {
      id: "surplus-governance",
      question:
        "Quando a compra no atacado no Ramadã 2026 gerou economia de ৳27,840 BDT, para onde foi o saldo?",
      options: [
        "Realocado em auxílios mensais para a viúva de um motorista e a família de um trabalhador ferido",
        "Usado em anúncios pagos em redes sociais",
        "Mantido como bônus executivo",
      ],
      correctIndex: 0,
      explanation:
        "Excedentes nunca viram despesa administrativa; a Campanha #18 redirecionou publicamente o valor para auxílios recorrentes.",
      proofUrl: "/projects/project-ramadan-2026",
      proofLabel: "Inspecionar Campanha #18",
    },
    {
      id: "dignity-charter",
      question:
        "Por que a We Do Charity evita close-ups de viúvas chorando ou crianças segurando sacos de comida?",
      options: [
        "Falta de celulares nos distritos",
        "Nossa Carta de Dignidade proíbe imagens exploradoras e prioriza notas fiscais e provas estruturais",
        "Não houve visitas de campo",
      ],
      correctIndex: 1,
      explanation:
        "Proteger a honra da família na aldeia é inegociável. O impacto é comprovado por recibos detalhados e conciliação dupla.",
      proofUrl: "/about/governance",
      proofLabel: "Ler Carta de Dignidade",
    },
  ],
};

export const WITNESS_NOTES_BY_LOCALE: Record<LocaleCode, WitnessNote[]> = {
  en: [
    {
      role: "Unukha Pagla Pir High School SSC 2020 Classmate Circle",
      context: "Sirajganj Peer Verification • Campaigns #4 & #19",
      quote:
        "When our classmate Omar Faruk earned admission to Begum Rokeya University, the registration deadline left less than 72 hours. Pooling ৳11,000 directly with zero platform fee kept his seat secure, and every classmate could verify the university receipt immediately.",
      verificationTag: "Verified Batch Contributors",
      campaignHref: "/projects/omar-faruk-university-enrollment",
      campaignLabel: "Campaign #4 Audit",
    },
    {
      role: "Bangladesh SEO & Digital Practitioner Peer Circle",
      context: "Kushtia Community Madrasa • Campaign #6",
      quote:
        "Instead of routing funds through multi-layer intermediaries, local coordinators purchased food staples directly for Al-Madrasatul Arabiyatu in Kushtia (৳29,600) and published the line-item breakdown publicly on the Git-backed ledger.",
      verificationTag: "Verified Peer Audit",
      campaignHref: "/projects/madrasa-second-support-kushtia",
      campaignLabel: "Campaign #6 Audit",
    },
    {
      role: "Moulvibazar Shelter & Sanitation Field Inspection",
      context: "Pond-Bank Stabilization & Enclosed Latrine • Campaign #11",
      quote:
        "When local well-drilling contractors quoted beyond safe technical limits for the pond-edge plot, We Do Charity documented the deferred tube-well honestly instead of inflating the invoice, delivering cement stabilization posts, sandbag retention, and a complete sanitary toilet for ৳27,140.",
      verificationTag: "On-Site Structural Log",
      campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
      campaignLabel: "Campaign #11 Audit",
    },
    {
      role: "Sirajganj Wholesale Bazar & Day-1 Ramadan Crew",
      context: "Calibrated Zakat Rations • Campaigns #10 & #18",
      quote:
        "Buying rice, lentils, oil, dates, chickpeas, and ORS saline at wholesale rates before Ramadan price spikes allowed unpaid student volunteers to deliver complete 20-item rations on Day 1 while locking unspent Zakat surpluses into bereaved-family stipends.",
      verificationTag: "Wholesale Voucher Verified",
      campaignHref: "/projects/project-ramadan-2026",
      campaignLabel: "Campaign #18 Audit",
    },
  ],
  bn: [
    {
      role: "উনুখা পাগলা পীর উচ্চ বিদ্যালয় এসএসসি ২০২০ সহপাঠী সার্কেল",
      context: "সিরাজগঞ্জ পিয়ার যাচাইকরণ • ক্যাম্পেইন #৪ ও #১৯",
      quote:
        "আমাদের সহপাঠী ওমর ফারুক বেগম রোকেয়া বিশ্ববিদ্যালয়ে ভর্তির সুযোগ পাওয়ার পর রেজিস্ট্রেশনের সময় ছিল মাত্র ৭২ ঘণ্টার কম। কোনো প্ল্যাটফর্ম ফি ছাড়াই সরাসরি ৳১১,০০০ টাকা সংগ্রহ করে তার ভর্তি নিশ্চিত করা হয় এবং প্রতিটি সহপাঠী বিশ্ববিদ্যালয়ের রসিদ তাৎক্ষণিকভাবে যাচাই করতে পেরেছে।",
      verificationTag: "যাচাইকৃত ব্যাচ অনুদানকারী",
      campaignHref: "/projects/omar-faruk-university-enrollment",
      campaignLabel: "ক্যাম্পেইন #৪ অডিট",
    },
    {
      role: "বাংলাদেশ এসইও ও ডিজিটাল প্র্যাকটিশনার কমিউনিটি",
      context: "কুষ্টিয়া কমিউনিটি মাদ্রাসা • ক্যাম্পেইন #৬",
      quote:
        "মধ্যস্বত্বভোগীর মাধ্যমে তহবিল না পাঠিয়ে স্থানীয় সমন্বয়কারীরা কুষ্টিয়ার আল-মাদ্রাসাতুল আরাবিয়াতু মাদ্রাসার জন্য সরাসরি ৳২৯,৬০০ টাকার খাদ্যসামগ্রী ক্রয় করেন এবং গিট-ভিত্তিক পাবলিক লেজারে প্রতিটি খরচের হিসাব প্রকাশ করেন।",
      verificationTag: "যাচাইকৃত পিয়ার অডিট",
      campaignHref: "/projects/madrasa-second-support-kushtia",
      campaignLabel: "ক্যাম্পেইন #৬ অডিট",
    },
    {
      role: "মৌলভীবাজার আবাসন ও স্যানিটেশন মাঠ পরিদর্শন",
      context: "পুকুরপাড়ের ঘর রক্ষা ও ঘেরা ল্যাট্রিন • ক্যাম্পেইন #১১",
      quote:
        "পুকুরপাড়ের জমিতে গভীর নলকূপ বসানো কারিগরিভাবে ঝুঁকিপূর্ণ হওয়ায় বিল বাড়িয়ে দেখানোর বদলে উই ডু চ্যারিটি স্বচ্ছভাবে তা নথিবদ্ধ করে এবং ৳২৭,১৪০ টাকায় সিমেন্টের খুঁটি, বালির বস্তা ও সম্পূর্ণ পাকা স্যানিটারি টয়লেট নির্মাণ সম্পন্ন করে।",
      verificationTag: "সরেজমিন নির্মাণ নথি",
      campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
      campaignLabel: "ক্যাম্পেইন #১১ অডিট",
    },
    {
      role: "সিরাজগঞ্জ পাইকারি বাজার ও ১ম রমজান স্বেচ্ছাসেবী দল",
      context: "পরিবারভিত্তিক যাকাত রেশন • ক্যাম্পেইন #১০ ও #১৮",
      quote:
        "রমজানের মূল্যবৃদ্ধির আগেই পাইকারি দরে চাল, ডাল, তেল, খেজুর, ছোলা ও খাবার স্যালাইন কিনে বিনা পারিশ্রমিকের শিক্ষার্থী স্বেচ্ছাসেবকেরা ১ম রমজানেই ২০ পদের রেশন পৌঁছে দেন এবং উদ্বৃত্ত যাকাত অর্থ শোকাহত পরিবারের মাসিক ভাতায় সংরক্ষিত রাখেন।",
      verificationTag: "পাইকারি ভাউচার যাচাইকৃত",
      campaignHref: "/projects/project-ramadan-2026",
      campaignLabel: "ক্যাম্পেইন #১৮ অডিট",
    },
  ],
  ar: [
    {
      role: "زملاء دفعة 2020 لمدرسة أونوخا باغلا بير الثانوية",
      context: "تحقق مجتمعي في سراج غانج • الحملتان #4 و #19",
      quote:
        "عندما حصل زميلنا عمر فاروق على قبول في جامعة بيغوم روكيا الحكومية قبل أقل من 72 ساعة من إغلاق التسجيل، جمعنا 11,000 تاكا مباشرة دون أي رسوم إدارية لتأمين مقعده الجامعي مع نشر إيصال الجامعة للتحقق العلني.",
      verificationTag: "مساهمون موثقون",
      campaignHref: "/projects/omar-faruk-university-enrollment",
      campaignLabel: "تدقيق الحملة #4",
    },
    {
      role: "شبكة متخصصي البحث الرقمي في بنغلاديش",
      context: "مدرسة كوشتيا المجتمعية • الحملة #6",
      quote:
        "بدلاً من الوسطاء، اشترى المنسقون المحليون المواد الغذائية مباشرة للمدرسة العربية في كوشتيا بقيمة 29,600 تاكا ونشروا الفواتير التفصيلية على السجل المفتوح.",
      verificationTag: "تدقيق أقران موثق",
      campaignHref: "/projects/madrasa-second-support-kushtia",
      campaignLabel: "تدقيق الحملة #6",
    },
    {
      role: "معاينة ميدانية للمأوى والصرف الصحي في مولفيبازار",
      context: "تثبيت منزل تارا بانو ومرحاض صحي • الحملة #11",
      quote:
        "وثقت المؤسسة بكل شفافية تأجيل حفر البئر بسبب طبيعة التربة المحاذية للبركة، وأنجزت تثبيت الأساسات بالأعمدة الإسمنتية وبناء مرحاض صحي متكامل بتكلفة 27,140 تاكا.",
      verificationTag: "سجل إنشائي ميداني",
      campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
      campaignLabel: "تدقيق الحملة #11",
    },
    {
      role: "فريق الشراء بالجملة وتوزيع اليوم الأول من رمضان في سراج غانج",
      context: "حصص الزكاة المعايرة • الحملتان #10 و #18",
      quote:
        "أدى شراء الأرز والعدس والزيت والتمر وأملاح الإماهة بأسعار الجملة قبل رمضان إلى إيصال طرود من 20 صنفاً في اليوم الأول وتوجيه وفورات الزكاة لإعانة الأسر المفجوعة.",
      verificationTag: "فواتير جملة موثقة",
      campaignHref: "/projects/project-ramadan-2026",
      campaignLabel: "تدقيق الحملة #18",
    },
  ],
  es: [
    {
      role: "Círculo de Exalumnos SSC 2020 de Unukha Pagla Pir",
      context: "Verificación de Pares en Sirajganj • Campañas #4 y #19",
      quote:
        "Cuando Omar Faruk ingresó a la Universidad Begum Rokeya con menos de 72 horas para registrarse, reunimos ৳11,000 directamente sin comisión y cada compañero verificó el recibo universitario al instante.",
      verificationTag: "Aportantes Verificados",
      campaignHref: "/projects/omar-faruk-university-enrollment",
      campaignLabel: "Auditoría #4",
    },
    {
      role: "Comunidad de Profesionales SEO y Digitales de Bangladesh",
      context: "Madrasa Comunitaria de Kushtia • Campaña #6",
      quote:
        "Sin intermediarios, los coordinadores compraron alimentos directamente para Al-Madrasatul Arabiyatu en Kushtia (৳29,600) y publicaron cada partida en el libro respaldado en Git.",
      verificationTag: "Auditoría entre Pares",
      campaignHref: "/projects/madrasa-second-support-kushtia",
      campaignLabel: "Auditoría #6",
    },
    {
      role: "Inspección de Vivienda y Saneamiento en Moulvibazar",
      context: "Estabilización y Letrina Cerrada • Campaña #11",
      quote:
        "En lugar de inflar el presupuesto por un pozo inviable junto al estanque, We Do Charity documentó honestamente el aplazamiento y construyó postes de cemento y una letrina sanitaria por ৳27,140.",
      verificationTag: "Registro Estructural",
      campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
      campaignLabel: "Auditoría #11",
    },
    {
      role: "Equipo de Compras Mayoristas de Ramadán en Sirajganj",
      context: "Raciones Zakat Calibradas • Campañas #10 y #18",
      quote:
        "Comprar arroz, lentejas, aceite, dátiles y suero oral al por mayor permitió entregar raciones de 20 artículos el Día 1 y reservar los excedentes de Zakat para estipendios familiares.",
      verificationTag: "Comprobantes Mayoristas",
      campaignHref: "/projects/project-ramadan-2026",
      campaignLabel: "Auditoría #18",
    },
  ],
  fr: [
    {
      role: "Promotion SSC 2020 du Lycée Unukha Pagla Pir",
      context: "Vérification à Sirajganj • Campagnes #4 et #19",
      quote:
        "Quand Omar Faruk a été admis à l'Université Begum Rokeya avec moins de 72 heures pour payer son inscription, nous avons réuni ৳11,000 sans frais et vérifié le reçu officiel immédiatement.",
      verificationTag: "Contributeurs Vérifiés",
      campaignHref: "/projects/omar-faruk-university-enrollment",
      campaignLabel: "Audit #4",
    },
    {
      role: "Cercle des Praticiens SEO et Numériques du Bangladesh",
      context: "Madrasa Communautaire de Kushtia • Campagne #6",
      quote:
        "Sans intermédiaires, les coordinateurs locaux ont acheté directement les vivres pour Al-Madrasatul Arabiyatu à Kushtia (৳29,600) avec publication complète sur le registre Git.",
      verificationTag: "Audit par les Pairs",
      campaignHref: "/projects/madrasa-second-support-kushtia",
      campaignLabel: "Audit #6",
    },
    {
      role: "Inspection Habitat et Assainissement à Moulvibazar",
      context: "Stabilisation de Berge & Latrine • Campagne #11",
      quote:
        "Face aux contraintes techniques d'un puits au bord de l'étang, We Do Charity a documenté le report avec honnêteté et livré poteaux en ciment et latrine sanitaire pour ৳27,140.",
      verificationTag: "Journal Structurel",
      campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
      campaignLabel: "Audit #11",
    },
    {
      role: "Équipe Achats de Gros du Ramadan à Sirajganj",
      context: "Rations Zakat Calibrées • Campagnes #10 et #18",
      quote:
        "L'achat de gros avant la hausse des prix a permis de livrer 20 denrées dès le Jour 1 et de bloquer les surplus de Zakat pour les familles endeuillées.",
      verificationTag: "Factures de Gros Vérifiées",
      campaignHref: "/projects/project-ramadan-2026",
      campaignLabel: "Audit #18",
    },
  ],
  zh: [
    {
      role: "Unukha Pagla Pir 中学 SSC 2020 届校友圈",
      context: "锡拉杰甘杰同行核查 • 项目 #4 与 #19",
      quote:
        "同学 Omar Faruk 收到 Begum Rokeya 大学录取通知时距注册截止不足 72 小时。零手续费直接筹集 ৳11,000 保住了他的学籍，每位同学都能即时查验学校收据。",
      verificationTag: "核实校友捐助",
      campaignHref: "/projects/omar-faruk-university-enrollment",
      campaignLabel: "项目 #4 审计",
    },
    {
      role: "孟加拉国 SEO 与数字从业者社群",
      context: "库什蒂亚社区经学院 • 项目 #6",
      quote:
        "当地协调员跳过多层中介，直接为库什蒂亚经学院采购 ৳29,600 主食，并在 Git 公开账本中完整公示明细。",
      verificationTag: "同行审计核实",
      campaignHref: "/projects/madrasa-second-support-kushtia",
      campaignLabel: "项目 #6 审计",
    },
    {
      role: "莫尔维巴扎尔住房与卫生现场验收",
      context: "池塘岸坡稳固与卫生厕所 • 项目 #11",
      quote:
        "因塘边钻井超出安全技术限制，团队如实记录延期原因而非虚高发票，以 ৳27,140 完成水泥桩加固与封闭式卫生厕所建设。",
      verificationTag: "现场工程日志",
      campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
      campaignLabel: "项目 #11 审计",
    },
    {
      role: "锡拉杰甘杰斋月批发采购与首日志愿者团队",
      context: "量化天课口粮 • 项目 #10 与 #18",
      quote:
        "在涨价前批发采购大米、扁豆、食用油、椰枣与口服补液盐，使志愿者在斋月第一天送达 20 项完整口粮，并将结余转入遗孀家庭补贴。",
      verificationTag: "批发凭证核实",
      campaignHref: "/projects/project-ramadan-2026",
      campaignLabel: "项目 #18 审计",
    },
  ],
  hi: [
    {
      role: "उनूखा पागला पीर हाई स्कूल SSC 2020 सहपाठी समूह",
      context: "सिराजगंज सहकर्मी सत्यापन • अभियान #4 एवं #19",
      quote:
        "जब हमारे सहपाठी उमर फ़ारूक को विश्वविद्यालय प्रवेश में 72 घंटे से भी कम समय मिला, तब बिना शुल्क सीधे ৳11,000 जुटाकर सीट सुरक्षित की गई और विश्वविद्यालय की रसीद तुरंत सत्यापित की गई।",
      verificationTag: "सत्यापित बैच योगदानकर्ता",
      campaignHref: "/projects/omar-faruk-university-enrollment",
      campaignLabel: "अभियान #4 ऑडिट",
    },
    {
      role: "बांग्लादेश SEO एवं डिजिटल पेशेवर समूह",
      context: "कुष्टिया सामुदायिक मदरसा • अभियान #6",
      quote:
        "बिचौलियों के बिना स्थानीय समन्वयकों ने सीधे कुष्टिया के मदरसे के लिए ৳29,600 की खाद्य सामग्री खरीदी और Git-आधारित सार्वजनिक लेजर में हिसाब प्रकाशित किया।",
      verificationTag: "सत्यापित सहकर्मी ऑडिट",
      campaignHref: "/projects/madrasa-second-support-kushtia",
      campaignLabel: "अभियान #6 ऑडिट",
    },
    {
      role: "मौलवीबाज़ार आवास एवं स्वच्छता निरीक्षण",
      context: "तालाब-तट स्थिरीकरण एवं शौचालय • अभियान #11",
      quote:
        "तालाब किनारे बोरिंग सुरक्षित न होने पर बिल बढ़ाने के बजाय उसे ईमानदारी से दर्ज किया गया और ৳27,140 में सीमेंट खंभों व स्वच्छ शौचालय का निर्माण पूरा हुआ।",
      verificationTag: "स्थानीय निर्माण लॉग",
      campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
      campaignLabel: "अभियान #11 ऑडिट",
    },
    {
      role: "सिराजगंज थोक बाज़ार एवं प्रथम रमज़ान टीम",
      context: "कैलिब्रेटेड ज़कात राशन • अभियान #10 एवं #18",
      quote:
        "महँगाई बढ़ने से पहले थोक दर पर सामग्री खरीदने से पहले दिन ही 20 वस्तुओं का राशन पहुँचा और बचा ज़कात धन शोकग्रस्त परिवारों के भत्ते में सुरक्षित रखा गया।",
      verificationTag: "थोक वाउचर सत्यापित",
      campaignHref: "/projects/project-ramadan-2026",
      campaignLabel: "अभियान #18 ऑडिट",
    },
  ],
  pt: [
    {
      role: "Círculo de Ex-alunos SSC 2020 de Unukha Pagla Pir",
      context: "Verificação em Sirajganj • Campanhas #4 e #19",
      quote:
        "Quando Omar Faruk passou na Universidade Begum Rokeya com menos de 72 horas para matrícula, reunimos ৳11,000 sem taxa e todos conferiram o recibo universitário imediatamente.",
      verificationTag: "Doadores Verificados",
      campaignHref: "/projects/omar-faruk-university-enrollment",
      campaignLabel: "Auditoria #4",
    },
    {
      role: "Comunidade de Profissionais SEO e Digitais de Bangladesh",
      context: "Madrasa Comunitária de Kushtia • Campanha #6",
      quote:
        "Sem intermediários, os coordenadores compraram alimentos diretamente para Al-Madrasatul Arabiyatu em Kushtia (৳29,600) e publicaram o detalhamento no razão Git.",
      verificationTag: "Auditoria entre Pares",
      campaignHref: "/projects/madrasa-second-support-kushtia",
      campaignLabel: "Auditoria #6",
    },
    {
      role: "Inspeção de Abrigo e Saneamento em Moulvibazar",
      context: "Estabilização e Latrina Fechada • Campanha #11",
      quote:
        "Quando o poço junto ao açude excedeu limites seguros, a equipe documentou o adiamento com transparência e entregou pilares de cimento e banheiro sanitário por ৳27,140.",
      verificationTag: "Registro Estrutural",
      campaignHref: "/projects/tara-banu-house-repair-sanitary-toilet",
      campaignLabel: "Auditoria #11",
    },
    {
      role: "Equipe de Compras no Atacado do Ramadã em Sirajganj",
      context: "Cestas Zakat Calibradas • Campanhas #10 e #18",
      quote:
        "Comprar no atacado antes da alta de preços permitiu entregar cestas com 20 itens no Dia 1 e destinar o excedente de Zakat a auxílios familiares contínuos.",
      verificationTag: "Notas de Atacado",
      campaignHref: "/projects/project-ramadan-2026",
      campaignLabel: "Auditoria #18",
    },
  ],
};

export const MEDIA_PROOF_STRINGS: Record<LocaleCode, MediaProofStrings> = {
  en: {
    watchFieldVideo: "Watch Official Field Video",
    openOnYoutube: "Open on YouTube",
    fbTitle: "Facebook Community",
    fbDesc: "Live campaign posts, receipts & donor updates at /wedocharitywork",
    gbpTitle: "Google Business Profile",
    gbpDesc: "Verified Mirpur 1216 Dhaka HQ • CID #36110182563957955",
    showMap: "Inspect Live GBP Map",
    hideMap: "Hide Embedded GBP Map",
    addressShort: "West Shewrapara, Mirpur 271, Dhaka 1216, BD",
    mapIframeTitle:
      "We Do Charity Verified Google Business Profile Map (Mirpur, Dhaka)",
    playAriaPrefix: "Play official YouTube field dispatch:",
  },
  bn: {
    watchFieldVideo: "অফিসিয়াল মাঠ পর্যায়ের ভিডিও দেখুন",
    openOnYoutube: "ইউটিউবে দেখুন",
    fbTitle: "ফেসবুক কমিউনিটি",
    fbDesc: "/wedocharitywork-এ লাইভ আপডেট ও রসিদসমূহ",
    gbpTitle: "গুগল বিজনেস প্রোফাইল",
    gbpDesc: "যাচাইকৃত মিরপুর ১২১৬ ঢাকা সদর দপ্তর • CID #36110182563957955",
    showMap: "লাইভ ম্যাপ দেখুন",
    hideMap: "ম্যাপ লুকান",
    addressShort: "পশ্চিম শেওড়াপাড়া, মিরপুর ২৭১, ঢাকা ১২১৬",
    mapIframeTitle: "উই ডু চ্যারিটি যাচাইকৃত গুগল ম্যাপ (মিরপুর, ঢাকা)",
    playAriaPrefix: "অফিসিয়াল ইউটিউব ভিডিও চালু করুন:",
  },
  ar: {
    watchFieldVideo: "شاهد الفيديو الميداني الرسمي",
    openOnYoutube: "فتح على يوتيوب",
    fbTitle: "مجتمع فيسبوك",
    fbDesc: "تحديثات الحملات والفواتير مباشرة على /wedocharitywork",
    gbpTitle: "ملف نشاط Google التجاري",
    gbpDesc: "مقر ميربور دكا الموثق • CID #36110182563957955",
    showMap: "عرض خريطة المقر المباشرة",
    hideMap: "إخفاء الخريطة",
    addressShort: "ويست شيورابارا، ميربور 271، دكا 1216",
    mapIframeTitle: "خريطة Google Business Profile الموثقة (ميربور، دكا)",
    playAriaPrefix: "تشغيل التقرير الميداني على يوتيوب:",
  },
  es: {
    watchFieldVideo: "Ver Video Oficial de Campo",
    openOnYoutube: "Abrir en YouTube",
    fbTitle: "Comunidad en Facebook",
    fbDesc: "Publicaciones en vivo y recibos en /wedocharitywork",
    gbpTitle: "Perfil de Empresa en Google",
    gbpDesc: "Sede verificada Mirpur 1216 Daca • CID #36110182563957955",
    showMap: "Ver Mapa de la Sede",
    hideMap: "Ocultar Mapa",
    addressShort: "West Shewrapara, Mirpur 271, Dhaka 1216, BD",
    mapIframeTitle: "Mapa verificado de Google Business Profile (Mirpur, Daca)",
    playAriaPrefix: "Reproducir despacho oficial en YouTube:",
  },
  fr: {
    watchFieldVideo: "Voir la Vidéo Officielle",
    openOnYoutube: "Ouvrir sur YouTube",
    fbTitle: "Communauté Facebook",
    fbDesc: "Publications en direct et reçus sur /wedocharitywork",
    gbpTitle: "Fiche Google Business",
    gbpDesc: "Siège vérifié Mirpur 1216 Dacca • CID #36110182563957955",
    showMap: "Afficher la Carte du Siège",
    hideMap: "Masquer la Carte",
    addressShort: "West Shewrapara, Mirpur 271, Dhaka 1216, BD",
    mapIframeTitle: "Carte vérifiée Google Business Profile (Mirpur, Dacca)",
    playAriaPrefix: "Lire le reportage officiel sur YouTube :",
  },
  zh: {
    watchFieldVideo: "观看官方实地视频",
    openOnYoutube: "在 YouTube 打开",
    fbTitle: "Facebook 社区",
    fbDesc: "在 /wedocharitywork 查看实时项目与凭证",
    gbpTitle: "Google 商家档案",
    gbpDesc: "达卡米尔布尔 1216 官方核实总部 • CID #36110182563957955",
    showMap: "查看总部实时地图",
    hideMap: "隐藏地图",
    addressShort: "West Shewrapara, Mirpur 271, Dhaka 1216, BD",
    mapIframeTitle: "We Do Charity Google 官方验证地图（达卡米尔布尔）",
    playAriaPrefix: "播放 YouTube 官方纪实视频：",
  },
  hi: {
    watchFieldVideo: "आधिकारिक फ़ील्ड वीडियो देखें",
    openOnYoutube: "YouTube पर खोलें",
    fbTitle: "Facebook समुदाय",
    fbDesc: "/wedocharitywork पर लाइव अपडेट और रसीदें",
    gbpTitle: "Google बिज़नेस प्रोफ़ाइल",
    gbpDesc: "सत्यापित मिरपुर 1216 ढाका मुख्यालय • CID #36110182563957955",
    showMap: "लाइव मुख्यालय मैप देखें",
    hideMap: "मैप छिपाएँ",
    addressShort: "वेस्ट शेवड़ापाड़ा, मिरपुर 271, ढाका 1216, BD",
    mapIframeTitle: "सत्यापित Google Business Profile मैप (मिरपुर, ढाका)",
    playAriaPrefix: "आधिकारिक YouTube वीडियो चलाएँ:",
  },
  pt: {
    watchFieldVideo: "Assistir Vídeo Oficial de Campo",
    openOnYoutube: "Abrir no YouTube",
    fbTitle: "Comunidade no Facebook",
    fbDesc: "Publicações ao vivo e recibos em /wedocharitywork",
    gbpTitle: "Perfil de Empresa no Google",
    gbpDesc: "Sede verificada Mirpur 1216 Daca • CID #36110182563957955",
    showMap: "Ver Mapa da Sede",
    hideMap: "Ocultar Mapa",
    addressShort: "West Shewrapara, Mirpur 271, Dhaka 1216, BD",
    mapIframeTitle: "Mapa verificado Google Business Profile (Mirpur, Daca)",
    playAriaPrefix: "Reproduzir vídeo oficial no YouTube:",
  },
};
