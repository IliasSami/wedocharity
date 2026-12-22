import type { LocaleCode } from "./config";

export interface ChatbotReplyTemplates {
  closeAria: string;
  zakatSliderTitle: string;
  zakatAssetsLabel: string;
  zakatSliderAria: string;
  zakatDueLabel: string;
  copyBtn: string;
  copiedBtn: string;
  walletBkash: string;
  walletNagad: string;
  walletBankSuffix: string;
  zakatText: string;
  zakatLinkPolicy: string;
  zakatLinkPolicySub: string;
  zakatLinkR18: string;
  zakatLinkR18Sub: string;
  zakatLinkDonate: string;
  zakatLinkDonateSub: string;
  donateText: string;
  donateImpactHintShelter: string;
  donateImpactHintRation: string;
  donateImpactHintKit: string;
  donateLinkPortal: string;
  donateLinkPortalSub: string;
  donateLinkLedger: string;
  donateLinkLedgerSub: string;
  overheadText: string;
  overheadLinkReport: string;
  overheadLinkReportSub: string;
  overheadLinkGov: string;
  overheadLinkGovSub: string;
  overheadLinkDash: string;
  overheadLinkDashSub: string;
  hospitalText: string;
  hospitalLinkGov: string;
  hospitalLinkGovSub: string;
  hospitalLinkTracks: string;
  hospitalLinkTracksSub: string;
  applyText: string;
  applyLinkForm: string;
  applyLinkFormSub: string;
  applyLinkTracks: string;
  applyLinkTracksSub: string;
  foundersText: string;
  foundersLinkTeam: string;
  foundersLinkTeamSub: string;
  foundersLinkVol: string;
  foundersLinkVolSub: string;
  foundersLinkContact: string;
  foundersLinkContactSub: string;
  budgetMatchText: string;
  searchMatchProj: string;
  searchMatchStudy: string;
  fallbackText: string;
  fallbackLinkProjects: string;
  fallbackLinkProjectsSub: string;
  fallbackLinkPillars: string;
  fallbackLinkPillarsSub: string;
  fallbackLinkDonate: string;
  fallbackLinkDonateSub: string;
}

export const CHATBOT_TEMPLATES: Record<LocaleCode, ChatbotReplyTemplates> = {
  en: {
    closeAria: "Close concierge chat",
    zakatSliderTitle: "Interactive 2.5% Zakat Slider",
    zakatAssetsLabel: "Assets:",
    zakatSliderAria: "Adjust zakatable assets in BDT",
    zakatDueLabel: "100% Direct Zakat Due:",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    walletBkash: "bKash (Personal/Send)",
    walletNagad: "Nagad (Personal/Send)",
    walletBankSuffix: "A/C",
    zakatText:
      "100% Direct Zakat (Tamlik): On ৳{base} BDT of net zakatable assets, your 2.5% annual Zakat is ৳{due} BDT. Founders cover all cash-out, hosting, and travel costs personally so 100% (৳{due} BDT) reaches verified households. Adjust the live calculator below:",
    zakatLinkPolicy: "Zakat Policy & Direct Calculator",
    zakatLinkPolicySub: "100% Tamlik segregation (৳0 held in reserve)",
    zakatLinkR18: "Campaign #18: Ramadan 2026 Zakat (৳85,800)",
    zakatLinkR18Sub: "Day-1 Sirajganj food & clothing audit",
    zakatLinkDonate: "Fulfill Zakat Now (0% Cut)",
    zakatLinkDonateSub: "bKash, Nagad, Upay or City Bank",
    donateText:
      "Contribute with 0% administrative or gateway deduction via mobile wallet or City Bank transfer.{hint} Tap any account below to copy, then submit your reference ID on our Donate page (2-12h verification):",
    donateImpactHintShelter:
      " A contribution of ৳{num} BDT delivers ৳{num} BDT to the field (0 BDT deducted), funding an enclosed concrete sanitary toilet and porch stabilization.",
    donateImpactHintRation:
      " A contribution of ৳{num} BDT delivers ৳{num} BDT to the field (0 BDT deducted), funding {packs} complete 20-item family Ramadan rations.",
    donateImpactHintKit:
      " A contribution of ৳{num} BDT delivers ৳{num} BDT to the field (0 BDT deducted) for emergency staple food or winter thermal kits.",
    donateLinkPortal: "Open 3-Step Donation & Receipt Portal",
    donateLinkPortalSub: "Select campaign & upload screenshot",
    donateLinkLedger: "Inspect Live Transparency Ledger",
    donateLinkLedgerSub: "৳{raised} BDT verified across {count} drives",
    overheadText:
      "Across {count} completed campaigns (Oct 2024 - 2026), We Do Charity raised ৳{raised} BDT and disbursed ৳{spent} BDT directly (৳0 held in reserve after Campaign #20 Madrasa Renovation). Administrative overhead is strictly ৳0 (0%): founders pay hosting, bKash/Nagad fees, and field travel privately, including ৳2,060 BDT in carpentry overruns.",
    overheadLinkReport: "2024-2026 Annual Financial Audit Report",
    overheadLinkReportSub: "Chronological P01-P20 reconciliation table",
    overheadLinkGov: "Governance & Beneficiary Dignity Charter",
    overheadLinkGovSub: "4 binding articles & Git-backed JSON trail",
    overheadLinkDash: "Live Ledger Dashboard",
    overheadLinkDashSub: "Real-time campaign totals",
    hospitalText:
      "Effective January 2026 (Charter Article III), We Do Charity moved away from acute hospital, surgical, and ICU fundraising because informal clinical billing cannot be audited line-by-line by volunteers. Historical pre-2026 aid (Campaign #2, ৳27,140) remains archived transparently, while current micro-grants focus on inspectable shelter, WASH latrines, winter kits, food rations, and university enrollment.",
    hospitalLinkGov: "Governance Charter (Article III)",
    hospitalLinkGovSub: "Non-clinical auditability mandate",
    hospitalLinkTracks: "4 Eligible Micro-Grant Tracks",
    hospitalLinkTracksSub: "৳3,500 - ৳48,000 BDT rural interventions",
    applyText:
      "Teachers, neighbors, and volunteers can nominate a vulnerable rural household or school at zero fee across four tracks: Classroom Lighting & Library (৳3,500-৳15,000), University Enrollment Bridge (৳8,000-৳18,000), Sanitary Latrine & Porch Stabilization (৳20,000-৳30,000), and Complete Shelter Reconstruction (৳35,000-৳48,000).",
    applyLinkForm: "Submit a Community Aid Nomination",
    applyLinkFormSub: "Direct intake form -> regional verification",
    applyLinkTracks: "Explore 4 Micro-Grant Tracks & Precedents",
    applyLinkTracksSub: "Budget ranges & turnaround times",
    foundersText:
      "We Do Charity was founded in October 2024 by Ilias Ahmed (Sami), Rabbi Miah, Mutasim Billah Mahin, and Imtiaz Ahmed Dipto. Zero salaries are drawn. Central desk: West Shewrapara, Mirpur 271, Dhaka 1216 (+880 1726-021267 • ilias@wedocharity.com) with hubs in Sirajganj, Moulvibazar, Kushtia, and Gopalganj.",
    foundersLinkTeam: "Meet Co-Founders & Regional Leads",
    foundersLinkTeamSub: "Dhaka, Sirajganj, Moulvibazar & Kushtia hubs",
    foundersLinkVol: "Join Unpaid Volunteer & Batch Network",
    foundersLinkVolSub: "District verifiers & campus drives",
    foundersLinkContact: "Contact Co-Founder Desk",
    foundersLinkContactSub: "Mirpur HQ & direct inquiry form",
    budgetMatchText:
      "Found {count} audited campaigns funded at or under ৳{num} BDT:",
    searchMatchProj:
      "Verified ledger match anchored by Campaign #{num} ({name}, ৳{raised} BDT in {geo}):",
    searchMatchStudy:
      "Most relevant verified impact hubs and empirical field studies from our knowledge graph:",
    fallbackText:
      "We Do Charity runs {count} audited campaigns (৳{raised} BDT raised, 0% overhead) across Sirajganj, Moulvibazar, Kushtia, Gopalganj, and Dhaka, backed by 6 impact pillars and 77 studies/dispatches. Ask about Zakat, bKash/Nagad, districts, beneficiary cases (Tara Banu, Dukhuni Aunty, Omar Faruk), or nominations:",
    fallbackLinkProjects: "Explore All 20 Verified Campaigns",
    fallbackLinkProjectsSub: "Itemized budgets & field photos",
    fallbackLinkPillars: "Six Humanitarian Impact Pillars",
    fallbackLinkPillarsSub: "Housing, WASH, Zakat, Winter & Education",
    fallbackLinkDonate: "Donate 100% Directly",
    fallbackLinkDonateSub: "0% fee mobile & bank channels",
  },
  bn: {
    closeAria: "চ্যাটবট বন্ধ করুন",
    zakatSliderTitle: "ইন্টারঅ্যাক্টিভ ২.৫% যাকাত ক্যালকুলেটর",
    zakatAssetsLabel: "সম্পদ:",
    zakatSliderAria: "যাকাতযোগ্য সম্পদের পরিমাণ নির্ধারণ করুন",
    zakatDueLabel: "১০০% সরাসরি প্রদেয় যাকাত:",
    copyBtn: "কপি",
    copiedBtn: "কপি হয়েছে",
    walletBkash: "বিকাশ (পার্সোনাল/Send Money)",
    walletNagad: "নগদ (পার্সোনাল/Send Money)",
    walletBankSuffix: "অ্যাকাউন্ট",
    zakatText:
      "১০০% সরাসরি যাকাত (তামলিক): ৳{base} টাকা যাকাতযোগ্য সম্পদে আপনার ২.৫% বার্ষিক যাকাত ৳{due} টাকা। ক্যাশ-আউট, হোস্টিং ও যাতায়াত খরচ প্রতিষ্ঠাতারা নিজেরা বহন করেন, ফলে পুরো ৳{due} টাকাই যাচাইকৃত পরিবারের হাতে পৌঁছায়। নিচের স্লাইডারে হিসাব করুন:",
    zakatLinkPolicy: "যাকাত নীতিমালা ও সরাসরি ক্যালকুলেটর",
    zakatLinkPolicySub: "১০০% তামলিক নীতি (রিজার্ভ ৳০)",
    zakatLinkR18: "ক্যাম্পেইন #১৮: রমজান ২০২৬ যাকাত (৳৮৫,৮০০)",
    zakatLinkR18Sub: "সিরাজগঞ্জে ১ম রমজানের খাদ্য ও বস্ত্র অডিট",
    zakatLinkDonate: "০% খরচে যাকাত পাঠান",
    zakatLinkDonateSub: "বিকাশ, নগদ, উপায় বা সিটি ব্যাংক",
    donateText:
      "০% প্রশাসনিক বা গেটওয়ে ফি-তে মোবাইল ওয়ালেট বা সিটি ব্যাংকে অনুদান পাঠান।{hint} নিচের যেকোনো নম্বরে ট্যাপ করে কপি করুন এবং অনুদান পাতায় রেফারেন্স আইডি দিন (২-১২ ঘণ্টায় যাচাই):",
    donateImpactHintShelter:
      " ৳{num} টাকা অনুদানের পুরো ৳{num} টাকাই মাঠে যাবে, যা একটি পাকা স্যানিটারি টয়লেট ও বারান্দা মেরামতে সহায়ক।",
    donateImpactHintRation:
      " ৳{num} টাকা অনুদানের পুরো ৳{num} টাকাই মাঠে যাবে, যা {packs}টি ২০-পদের পারিবারিক রমজান রেশন জোগাবে।",
    donateImpactHintKit:
      " ৳{num} টাকা অনুদানের পুরো ৳{num} টাকাই জরুরি খাদ্য বা শীতকালীন সুরক্ষা কিটে ব্যয় হবে।",
    donateLinkPortal: "৩-ধাপের অনুদান ও রসিদ পোর্টাল",
    donateLinkPortalSub: "ক্যাম্পেইন বাছাই ও স্ক্রিনশট আপলোড",
    donateLinkLedger: "লাইভ স্বচ্ছতা লেজার দেখুন",
    donateLinkLedgerSub: "{count}টি প্রকল্পে ৳{raised} টাকা যাচাইকৃত",
    overheadText:
      "{count}টি সম্পন্ন প্রকল্পে (অক্টোবর ২০২৪ - ২০২৬) উই ডু চ্যারিটি ৳{raised} টাকা সংগ্রহ এবং ৳{spent} টাকা সরাসরি বিতরণ করেছে (প্রকল্প #২০ মাদ্রাসা নির্মাণে বিতরণের পর রিজার্ভ ৳০)। প্রশাসনিক ব্যয় সম্পূর্ণ ৳০ (০%): হোস্টিং, ক্যাশ-আউট ফি, যাতায়াত ও ৳২,০৬০ টাকার অতিরিক্ত নির্মাণ ব্যয় প্রতিষ্ঠাতারা ব্যক্তিগতভাবে বহন করেন।",
    overheadLinkReport: "২০২৪-২০২৬ বার্ষিক আর্থিক অডিট রিপোর্ট",
    overheadLinkReportSub: "P01-P20 পূর্ণাঙ্গ হিসাব বিবরণী",
    overheadLinkGov: "গভর্ন্যান্স ও মর্যাদা সনদ",
    overheadLinkGovSub: "৪টি বাধ্যতামূলক নীতি ও গিট লেজার",
    overheadLinkDash: "লাইভ লেজার ড্যাশবোর্ড",
    overheadLinkDashSub: "প্রকল্পভিত্তিক রিয়েল-টাইম হিসাব",
    hospitalText:
      "জানুয়ারি ২০২৬ থেকে (সনদ অনুচ্ছেদ ৩) হাসপাতাল ও আইসিইউ ফান্ডরেইজিং বন্ধ করা হয়েছে, কারণ অসংগঠিত মেডিকেল বিল স্বেচ্ছাসেবকদের দ্বারা লাইন-বাই-লাইন অডিট করা সম্ভব নয়। পূর্ববর্তী সহায়তা (#২, ৳২৭,১৪০) সংরক্ষিত আছে; বর্তমান মাইক্রো-গ্র্যান্ট আবাসন, স্যানিটেশন, শীতবস্ত্র, খাদ্য ও শিক্ষায় নিবদ্ধ।",
    hospitalLinkGov: "গভর্ন্যান্স সনদ (অনুচ্ছেদ ৩)",
    hospitalLinkGovSub: "নন-ক্লিনিক্যাল অডিট নীতিমালা",
    hospitalLinkTracks: "৪টি যোগ্য মাইক্রো-গ্র্যান্ট খাত",
    hospitalLinkTracksSub: "৳৩,৫০০ - ৳৪৮,০০০ টাকা গ্রামীণ সহায়তা",
    applyText:
      "শিক্ষক, প্রতিবেশী ও স্বেচ্ছাসেবীরা বিনামূল্যে ৪টি খাতে অসহায় পরিবার বা প্রতিষ্ঠান মনোনীত করতে পারেন: শ্রেণিকক্ষ আলো ও লাইব্রেরি (৳৩,৫০০-৳১৫,০০০), বিশ্ববিদ্যালয় ভর্তি সহায়তা (৳৮,০০০-৳১৮,০০০), পাকা ল্যাট্রিন ও বারান্দা মেরামত (৳২০,০০০-৳৩০,০০০) এবং পূর্ণাঙ্গ ঘর নির্মাণ (৳৩৫,০০০-৳৪৮,০০০)।",
    applyLinkForm: "মনোনয়ন ফর্ম জমা দিন",
    applyLinkFormSub: "সরাসরি আবেদন ও আঞ্চলিক যাচাইকরণ",
    applyLinkTracks: "৪টি মাইক্রো-গ্র্যান্ট খাত দেখুন",
    applyLinkTracksSub: "বাজেট সীমা ও সময়কাল",
    foundersText:
      "উই ডু চ্যারিটি অক্টোবর ২০২৪-এ প্রতিষ্ঠিত হয় ইলিয়াস আহমেদ (সামি), রাব্বি মিয়া, মুতাসিম বিল্লাহ মাহিন ও ইমতিয়াজ আহমেদ দীপ্তর দ্বারা। কোনো বেতন নেওয়া হয় না। কেন্দ্রীয় ডেস্ক: পশ্চিম শেওড়াপাড়া, মিরপুর ২৭১, ঢাকা ১২১৬ (+880 1726-021267 • ilias@wedocharity.com)।",
    foundersLinkTeam: "সহ-প্রতিষ্ঠাতা ও আঞ্চলিক নেতৃত্ব",
    foundersLinkTeamSub: "ঢাকা, সিরাজগঞ্জ, মৌলভীবাজার ও কুষ্টিয়া",
    foundersLinkVol: "স্বেচ্ছাসেবক নেটওয়ার্কে যুক্ত হন",
    foundersLinkVolSub: "জেলা যাচাইকারী ও ক্যাম্পাস কার্যক্রম",
    foundersLinkContact: "সহ-প্রতিষ্ঠাতা ডেস্কে যোগাযোগ",
    foundersLinkContactSub: "মিরপুর সদর দপ্তর ও বার্তা ফর্ম",
    budgetMatchText:
      "৳{num} টাকার মধ্যে সম্পন্ন {count}টি নিরীক্ষিত প্রকল্প পাওয়া গেছে:",
    searchMatchProj:
      "আপনার প্রশ্নের জন্য যাচাইকৃত রেকর্ড, ক্যাম্পেইন #{num} ({name}, ৳{raised} টাকা, {geo}):",
    searchMatchStudy:
      "আমাদের নলেজ গ্রাফ থেকে সবচেয়ে প্রাসঙ্গিক যাচাইকৃত হাব ও গবেষণা প্রবন্ধ:",
    fallbackText:
      "উই ডু চ্যারিটি {count}টি নিরীক্ষিত প্রকল্প (৳{raised} টাকা সংগৃহীত, ০% ওভারহেড), ৬টি ইমপ্যাক্ট পিলার ও ৭৭টি গবেষণা/নিউজ পরিচালনা করে। যাকাত, বিকাশ/নগদ, জেলা (সিরাজগঞ্জ, মৌলভীবাজার), তারা বানু, দুখুনি আন্টি, ওমর ফারুক বা মনোনয়ন সম্পর্কে জিজ্ঞাসা করুন:",
    fallbackLinkProjects: "সকল ২০টি যাচাইকৃত প্রকল্প দেখুন",
    fallbackLinkProjectsSub: "বিস্তারিত বাজেট ও মাঠের ছবি",
    fallbackLinkPillars: "৬টি মানবিক ইমপ্যাক্ট পিলার",
    fallbackLinkPillarsSub: "আবাসন, স্যানিটেশন, যাকাত ও শিক্ষা",
    fallbackLinkDonate: "১০০% সরাসরি অনুদান দিন",
    fallbackLinkDonateSub: "০% ফি মোবাইল ও ব্যাংক মাধ্যম",
  },
  ar: {
    closeAria: "إغلاق المساعد الذكي",
    zakatSliderTitle: "حاسبة الزكاة التفاعلية 2.5%",
    zakatAssetsLabel: "الأصول:",
    zakatSliderAria: "تعديل الأصول الخاضعة للزكاة بالتاكا",
    zakatDueLabel: "الزكاة المباشرة المستحقة 100%:",
    copyBtn: "نسخ",
    copiedBtn: "تم النسخ",
    walletBkash: "bKash (شخصي / إرسال)",
    walletNagad: "Nagad (شخصي / إرسال)",
    walletBankSuffix: "حساب",
    zakatText:
      "زكاة مباشرة 100% (تمليك): على أصول خاضعة للزكاة قدرها ৳{base} تاكا، تبلغ زكاتك السنوية 2.5% نحو ৳{due} تاكا. يتحمل المؤسسون جميع رسوم السحب والاستضافة والتنقل شخصياً ليصل كامل مبلغ ৳{due} إلى الأسر المستحقة:",
    zakatLinkPolicy: "سياسة الزكاة والحاسبة المباشرة",
    zakatLinkPolicySub: "عزل كامل لأموال التمليك (الاحتياطي ৳0)",
    zakatLinkR18: "الحملة #18: زكاة رمضان 2026 (৳85,800)",
    zakatLinkR18Sub: "تدقيق طرود اليوم الأول في سراج غانج",
    zakatLinkDonate: "أدِّ زكاتك الآن (0% خصم)",
    zakatLinkDonateSub: "bKash أو Nagad أو Upay أو City Bank",
    donateText:
      "ساهم بخصم إداري 0% عبر المحافظ المحمولة أو City Bank.{hint} اضغط للنسخ ثم أرسل الرقم المرجعي عبر صفحة التبرع (التحقق خلال 2-12 ساعة):",
    donateImpactHintShelter:
      " مساهمة ৳{num} تاكا تصل كاملة للميدان (0 خصم)، وتغطي إنشاء مرحاض صحي خرساني وتثبيت الشرفة.",
    donateImpactHintRation:
      " مساهمة ৳{num} تاكا تصل كاملة للميدان (0 خصم)، وتوفر {packs} سلة غذائية رمضانية من 20 صنفاً.",
    donateImpactHintKit:
      " مساهمة ৳{num} تاكا تصل كاملة للميدان (0 خصم) للغذاء الطارئ أو حزم الدفء الشتوية.",
    donateLinkPortal: "بوابة التبرع والإيصال من 3 خطوات",
    donateLinkPortalSub: "اختر الحملة وارفع لقطة الشاشة",
    donateLinkLedger: "السجل المالي المفتوح",
    donateLinkLedgerSub: "৳{raised} تاكا موثقة عبر {count} حملة",
    overheadText:
      "عبر {count} حملة مكتملة (أكتوبر 2024 - 2026)، جمعت المؤسسة ৳{raised} تاكا وصرفت ৳{spent} تاكا مباشرة (الاحتياطي ৳0 بعد الحملة #20 لترميم وتوسعة المدرسة). النفقات الإدارية ৳0 (0%) تماماً، إذ يغطي المؤسسون الاستضافة والرسوم والتنقل شخصياً بما في ذلك تجاوز نجارة قدره ৳2,060 تاكا.",
    overheadLinkReport: "تقرير التدقيق المالي السنوي 2024-2026",
    overheadLinkReportSub: "جدول المطابقة الزمنية P01-P20",
    overheadLinkGov: "ميثاق الحوكمة وكرامة المستفيدين",
    overheadLinkGovSub: "4 مواد ملزمة وسجل JSON مفتوح على Git",
    overheadLinkDash: "لوحة السجل المباشر",
    overheadLinkDashSub: "إجماليات الحملات المحدثة",
    hospitalText:
      "اعتباراً من يناير 2026 (المادة الثالثة من الميثاق)، توقفت المؤسسة عن جمع التبرعات للمستشفيات والعمليات الحرجة لصعوبة تدقيق الفواتير الطبية غير الرسمية سطراً بسطر. الأرشيف التاريخي (#2، ৳27,140) محفوظ علناً، وتتركز المنح الحالية في المأوى والمراحيض الصحية والشتاء والغذاء والتعليم.",
    hospitalLinkGov: "ميثاق الحوكمة (المادة الثالثة)",
    hospitalLinkGovSub: "سياسة النطاق غير السريري القابل للتدقيق",
    hospitalLinkTracks: "4 مسارات للمنح الصغيرة",
    hospitalLinkTracksSub: "تدخلات ريفية بقيمة ৳3,500 - ৳48,000 تاكا",
    applyText:
      "يمكن للمعلمين والجيران والمتطوعين ترشيح أسرة أو مدرسة محتاجة مجاناً ضمن 4 مسارات: الإضاءة والمكتبات (৳3,500-৳15,000)، منحة التسجيل الجامعي (৳8,000-৳18,000)، مرحاض صحي وتثبيت الشرفة (৳20,000-৳30,000)، وإعادة بناء المأوى (৳35,000-৳48,000).",
    applyLinkForm: "تقديم ترشيح مساعدة مجتمعية",
    applyLinkFormSub: "استمارة مباشرة ثم تحقق ميداني",
    applyLinkTracks: "استعراض مسارات المنح الصغيرة",
    applyLinkTracksSub: "الميزانيات والمدد الزمنية",
    foundersText:
      "تأسست We Do Charity في أكتوبر 2024 على يد إلياس أحمد (سامي)، ورابي ميا، ومعتصم بالله ماهين، وامتياز أحمد ديبتو بدون أي رواتب. المقر: ويست شيورابارا، ميربور 271، دكا 1216 (+880 1726-021267 • ilias@wedocharity.com).",
    foundersLinkTeam: "المؤسسون وقادة الأقاليم",
    foundersLinkTeamSub: "دكا وسراج غانج ومولفيبازار وكوشتيا",
    foundersLinkVol: "الانضمام لشبكة المتطوعين",
    foundersLinkVolSub: "التحقق الميداني ومبادرات الجامعات",
    foundersLinkContact: "التواصل مع مكتب المؤسسين",
    foundersLinkContactSub: "مقر ميربور ونموذج الاستفسار",
    budgetMatchText: "تم العثور على {count} حملة مدققة بميزانية حتى ৳{num} تاكا:",
    searchMatchProj: "نتيجة موثقة ترتكز على الحملة #{num} ({name}، ৳{raised} تاكا في {geo}):",
    searchMatchStudy: "أكثر المحاور والدراسات الميدانية صلة من رسم المعرفة:",
    fallbackText:
      "تدير We Do Charity عدد {count} حملة مدققة (৳{raised} تاكا، 0% نفقات إدارية) و6 محاور و76 دراسة ونشرة. اسأل عن الزكاة أو bKash/Nagad أو المناطق أو الحالات الموثقة أو ترشيح أسرة:",
    fallbackLinkProjects: "استعرض جميع الحملات الـ 20",
    fallbackLinkProjectsSub: "الميزانيات التفصيلية والصور الميدانية",
    fallbackLinkPillars: "المحاور الإنسانية الستة",
    fallbackLinkPillarsSub: "المأوى والصرف الصحي والزكاة والتعليم",
    fallbackLinkDonate: "تبرع بنسبة 100% مباشرة",
    fallbackLinkDonateSub: "قنوات المحافظ والبنك بدون رسوم",
  },
  es: {
    closeAria: "Cerrar chat asistente",
    zakatSliderTitle: "Calculadora Interactiva Zakat 2.5%",
    zakatAssetsLabel: "Activos:",
    zakatSliderAria: "Ajustar activos sujetos a Zakat en BDT",
    zakatDueLabel: "Zakat 100% Directo:",
    copyBtn: "Copiar",
    copiedBtn: "Copiado",
    walletBkash: "bKash (Personal/Envío)",
    walletNagad: "Nagad (Personal/Envío)",
    walletBankSuffix: "Cta.",
    zakatText:
      "Zakat 100% Directo (Tamlik): sobre ৳{base} BDT en activos netos, su Zakat anual (2.5%) es ৳{due} BDT. Los fundadores cubren comisiones, hosting y viajes para que el 100% (৳{due}) llegue a hogares verificados:",
    zakatLinkPolicy: "Política Zakat y Calculadora",
    zakatLinkPolicySub: "Segregación Tamlik (৳0 en reserva)",
    zakatLinkR18: "Campaña #18: Zakat Ramadán 2026 (৳85,800)",
    zakatLinkR18Sub: "Auditoría de raciones Día 1 en Sirajganj",
    zakatLinkDonate: "Cumplir Zakat (0% Comisión)",
    zakatLinkDonateSub: "bKash, Nagad, Upay o City Bank",
    donateText:
      "Contribuya con 0% de comisión mediante billetera móvil o City Bank.{hint} Toque para copiar y registre su referencia en la página Donar (verificación 2-12h):",
    donateImpactHintShelter:
      " Un aporte de ৳{num} BDT llega íntegro (0 descuento), financiando una letrina sanitaria de hormigón y refuerzo de porche.",
    donateImpactHintRation:
      " Un aporte de ৳{num} BDT llega íntegro (0 descuento), cubriendo {packs} raciones familiares de 20 artículos.",
    donateImpactHintKit:
      " Un aporte de ৳{num} BDT llega íntegro (0 descuento) para alimentos de emergencia o kits térmicos.",
    donateLinkPortal: "Portal de Donación en 3 Pasos",
    donateLinkPortalSub: "Seleccione campaña y suba captura",
    donateLinkLedger: "Ver Libro de Transparencia",
    donateLinkLedgerSub: "৳{raised} BDT verificados en {count} campañas",
    overheadText:
      "En {count} campañas completadas (oct 2024 - 2026), We Do Charity recaudó ৳{raised} BDT y desembolsó ৳{spent} BDT directamente. El gasto administrativo es ৳0 (0%): los fundadores pagan hosting, comisiones y viajes, incluso ৳2,060 BDT de sobrecosto de carpintería.",
    overheadLinkReport: "Informe Anual de Auditoría 2024-2026",
    overheadLinkReportSub: "Conciliación cronológica P01-P20",
    overheadLinkGov: "Carta de Gobernanza y Dignidad",
    overheadLinkGovSub: "4 artículos vinculantes y registro Git",
    overheadLinkDash: "Panel del Libro en Vivo",
    overheadLinkDashSub: "Totales en tiempo real",
    hospitalText:
      "Desde enero de 2026 (Artículo III), no realizamos recaudación hospitalaria ni de UCI porque las facturas clínicas informales no pueden auditarse línea por línea. La ayuda previa (#2, ৳27,140) sigue archivada y las microsubvenciones se enfocan en vivienda, letrinas, invierno, alimentos y matrícula universitaria.",
    hospitalLinkGov: "Carta de Gobernanza (Artículo III)",
    hospitalLinkGovSub: "Mandato no clínico auditable",
    hospitalLinkTracks: "4 Líneas de Microsubvenciones",
    hospitalLinkTracksSub: "Intervenciones de ৳3,500 a ৳48,000 BDT",
    applyText:
      "Docentes, vecinos y voluntarios pueden nominar hogares o escuelas sin costo en 4 líneas: Iluminación y Biblioteca (৳3,500-৳15,000), Matrícula Universitaria (৳8,000-৳18,000), Letrina y Porche (৳20,000-৳30,000) y Reconstrucción de Vivienda (৳35,000-৳48,000).",
    applyLinkForm: "Enviar Nominación Comunitaria",
    applyLinkFormSub: "Ingreso directo y verificación regional",
    applyLinkTracks: "Ver las 4 Líneas y Precedentes",
    applyLinkTracksSub: "Rangos y plazos",
    foundersText:
      "Fundada en octubre de 2024 por Ilias Ahmed (Sami), Rabbi Miah, Mutasim Billah Mahin e Imtiaz Ahmed Dipto. Cero salarios. Sede: West Shewrapara, Mirpur 271, Dhaka 1216 (+880 1726-021267 • ilias@wedocharity.com).",
    foundersLinkTeam: "Cofundadores y Líderes Regionales",
    foundersLinkTeamSub: "Daca, Sirajganj, Moulvibazar y Kushtia",
    foundersLinkVol: "Red de Voluntarios sin Sueldo",
    foundersLinkVolSub: "Verificadores locales y campus",
    foundersLinkContact: "Contactar Mesa de Cofundadores",
    foundersLinkContactSub: "Sede Mirpur y formulario directo",
    budgetMatchText: "Se encontraron {count} campañas auditadas hasta ৳{num} BDT:",
    searchMatchProj: "Registro verificado anclado en Campaña #{num} ({name}, ৳{raised} BDT en {geo}):",
    searchMatchStudy: "Pilares y estudios verificados más relevantes del grafo de conocimiento:",
    fallbackText:
      "We Do Charity gestiona {count} campañas auditadas (৳{raised} BDT, 0% gastos admin), 6 pilares y 77 publicaciones. Pregunte por Zakat, bKash/Nagad, distritos, casos (Tara Banu, Dukhuni Aunty, Omar Faruk) o nominaciones:",
    fallbackLinkProjects: "Ver las 20 Campañas Verificadas",
    fallbackLinkProjectsSub: "Presupuestos detallados y fotos",
    fallbackLinkPillars: "Seis Pilares de Impacto",
    fallbackLinkPillarsSub: "Vivienda, WASH, Zakat y Educación",
    fallbackLinkDonate: "Donar 100% Directo",
    fallbackLinkDonateSub: "Canales móviles y bancarios 0% comisión",
  },
  fr: {
    closeAria: "Fermer le concierge",
    zakatSliderTitle: "Calculateur Interactif Zakat 2,5 %",
    zakatAssetsLabel: "Actifs :",
    zakatSliderAria: "Ajuster les actifs éligibles à la Zakat en BDT",
    zakatDueLabel: "Zakat 100 % Directe :",
    copyBtn: "Copier",
    copiedBtn: "Copié",
    walletBkash: "bKash (Personnel/Envoi)",
    walletNagad: "Nagad (Personnel/Envoi)",
    walletBankSuffix: "Cpte",
    zakatText:
      "Zakat 100 % Directe (Tamlik) : sur ৳{base} BDT d'actifs nets, votre Zakat annuelle (2,5 %) est de ৳{due} BDT. Les fondateurs paient retraits, hébergement et déplacements pour que 100 % (৳{due}) atteigne les foyers vérifiés :",
    zakatLinkPolicy: "Politique Zakat & Calculateur",
    zakatLinkPolicySub: "Séparation Tamlik (৳0 en réserve)",
    zakatLinkR18: "Campagne #18 : Zakat Ramadan 2026 (৳85,800)",
    zakatLinkR18Sub: "Audit Jour 1 à Sirajganj",
    zakatLinkDonate: "Verser la Zakat (0 % Frais)",
    zakatLinkDonateSub: "bKash, Nagad, Upay ou City Bank",
    donateText:
      "Contribuez avec 0 % de frais via portefeuille mobile ou City Bank.{hint} Cliquez pour copier puis envoyez la référence sur la page Don (vérification 2-12h) :",
    donateImpactHintShelter:
      " Un don de ৳{num} BDT arrive intégralement (0 déduction), finançant une latrine en béton et la consolidation du porche.",
    donateImpactHintRation:
      " Un don de ৳{num} BDT arrive intégralement (0 déduction), couvrant {packs} colis alimentaires de 20 articles.",
    donateImpactHintKit:
      " Un don de ৳{num} BDT arrive intégralement (0 déduction) pour l'aide alimentaire ou les kits d'hiver.",
    donateLinkPortal: "Portail de Don en 3 Étapes",
    donateLinkPortalSub: "Choisir la campagne et importer la capture",
    donateLinkLedger: "Consulter le Registre Ouvert",
    donateLinkLedgerSub: "৳{raised} BDT vérifiés sur {count} campagnes",
    overheadText:
      "Sur {count} campagnes achevées (oct 2024 - 2026), We Do Charity a collecté ৳{raised} BDT et versé ৳{spent} BDT directement. Les frais administratifs sont de ৳0 (0 %), pris en charge par les fondateurs, y compris ৳2,060 BDT de dépassement de menuiserie.",
    overheadLinkReport: "Rapport d'Audit Annuel 2024-2026",
    overheadLinkReportSub: "Tableau chronologique P01-P20",
    overheadLinkGov: "Charte de Gouvernance & Dignité",
    overheadLinkGovSub: "4 articles contraignants & trace Git",
    overheadLinkDash: "Tableau de Bord en Direct",
    overheadLinkDashSub: "Totaux en temps réel",
    hospitalText:
      "Depuis janvier 2026 (Article III), nous n'organisons plus de collectes hospitalières ou soins intensifs car les factures cliniques informelles ne sont pas auditables ligne par ligne. L'archive antérieure (#2, ৳27,140) reste publique et nos subventions ciblent habitat, latrines, hiver, vivres et université.",
    hospitalLinkGov: "Charte de Gouvernance (Article III)",
    hospitalLinkGovSub: "Mandat non clinique auditable",
    hospitalLinkTracks: "4 Volets de Micro-Subventions",
    hospitalLinkTracksSub: "Interventions de ৳3,500 à ৳48,000 BDT",
    applyText:
      "Enseignants, voisins et bénévoles peuvent signaler gratuitement un foyer ou une école sur 4 volets : Éclairage & Bibliothèque (৳3,500-৳15,000), Inscription Universitaire (৳8,000-৳18,000), Latrine & Porche (৳20,000-৳30,000) et Reconstruction (৳35,000-৳48,000).",
    applyLinkForm: "Soumettre un Signalement",
    applyLinkFormSub: "Formulaire direct & vérification locale",
    applyLinkTracks: "Explorer les 4 Volets",
    applyLinkTracksSub: "Budgets et délais",
    foundersText:
      "Fondée en octobre 2024 par Ilias Ahmed (Sami), Rabbi Miah, Mutasim Billah Mahin et Imtiaz Ahmed Dipto. Zéro salaire. Siège : West Shewrapara, Mirpur 271, Dhaka 1216 (+880 1726-021267 • ilias@wedocharity.com).",
    foundersLinkTeam: "Cofondateurs & Responsables Régionaux",
    foundersLinkTeamSub: "Dacca, Sirajganj, Moulvibazar & Kushtia",
    foundersLinkVol: "Réseau Bénévole Non Rémunéré",
    foundersLinkVolSub: "Vérificateurs locaux et campus",
    foundersLinkContact: "Contacter les Cofondateurs",
    foundersLinkContactSub: "Siège Mirpur & formulaire",
    budgetMatchText: "{count} campagnes auditées trouvées jusqu'à ৳{num} BDT :",
    searchMatchProj: "Correspondance vérifiée, Campagne #{num} ({name}, ৳{raised} BDT à {geo}) :",
    searchMatchStudy: "Piliers et études vérifiés les plus pertinents :",
    fallbackText:
      "We Do Charity mène {count} campagnes auditées (৳{raised} BDT, 0 % frais), 6 piliers et 77 études. Posez vos questions sur la Zakat, bKash/Nagad, les districts, les dossiers (Tara Banu, Dukhuni Aunty, Omar Faruk) ou les signalements :",
    fallbackLinkProjects: "Explorer les 20 Campagnes Vérifiées",
    fallbackLinkProjectsSub: "Budgets détaillés et photos",
    fallbackLinkPillars: "Six Piliers d'Impact",
    fallbackLinkPillarsSub: "Habitat, WASH, Zakat & Éducation",
    fallbackLinkDonate: "Donner 100 % en Direct",
    fallbackLinkDonateSub: "Mobile et banque à 0 % frais",
  },
  zh: {
    closeAria: "关闭智能助手",
    zakatSliderTitle: "交互式 2.5% 天课计算器",
    zakatAssetsLabel: "资产：",
    zakatSliderAria: "调整应缴天课资产（BDT）",
    zakatDueLabel: "100% 直达应缴天课：",
    copyBtn: "复制",
    copiedBtn: "已复制",
    walletBkash: "bKash（个人/转账）",
    walletNagad: "Nagad（个人/转账）",
    walletBankSuffix: "账户",
    zakatText:
      "100% 直达天课（Tamlik）：若净应税资产为 ৳{base} BDT，您每年 2.5% 天课为 ৳{due} BDT。创始人私人承担提现、托管及差旅费用，确保全部 ৳{due} BDT 到达受助家庭：",
    zakatLinkPolicy: "天课政策与直达计算器",
    zakatLinkPolicySub: "Tamlik 专款隔离（储备金余额 ৳0）",
    zakatLinkR18: "项目 #18：2026 斋月天课（৳85,800）",
    zakatLinkR18Sub: "锡拉杰甘杰首日口粮审计",
    zakatLinkDonate: "立即履行天课（0% 扣除）",
    zakatLinkDonateSub: "bKash、Nagad、Upay 或 City Bank",
    donateText:
      "通过手机钱包或 City Bank 进行 0% 手续费捐赠。{hint} 点击下方账号复制，并在捐赠页提交参考号（2-12 小时人工核验）：",
    donateImpactHintShelter:
      " 您捐赠的 ৳{num} BDT 将全额到达一线（0 扣除），可资助封闭式混凝土卫生厕所与门廊加固。",
    donateImpactHintRation:
      " 您捐赠的 ৳{num} BDT 将全额到达一线（0 扣除），可提供 {packs} 份 20 项斋月家庭口粮。",
    donateImpactHintKit:
      " 您捐赠的 ৳{num} BDT 将全额到达一线（0 扣除），用于应急口粮或冬季保暖包。",
    donateLinkPortal: "3 步捐赠与电子收据入口",
    donateLinkPortalSub: "选择项目并上传截图",
    donateLinkLedger: "查看实时透明账本",
    donateLinkLedgerSub: "{count} 个项目共核实 ৳{raised} BDT",
    overheadText:
      "在 {count} 个已完成项目（2024 年 10 月 - 2026）中，共筹集 ৳{raised} BDT 并直接发放 ৳{spent} BDT。行政管理费严格为 ৳0（0%）：主机、手续费、差旅及 ৳2,060 木工超支均由创始人私人承担。",
    overheadLinkReport: "2024-2026 年度财务审计报告",
    overheadLinkReportSub: "P01-P20 按时间核对表",
    overheadLinkGov: "治理与受助者尊严宪章",
    overheadLinkGovSub: "4 项约束条款与 Git 公开日志",
    overheadLinkDash: "实时账本仪表盘",
    overheadLinkDashSub: "项目实时汇总",
    hospitalText:
      "自 2026 年 1 月起（宪章第三条），因非正规医院账单无法逐项审计，本组织停止重症/ICU 医疗筹款。历史记录（#2，৳27,140）公开留档，当前微资助专注于住房、厕所、冬衣、粮食与大学入学。",
    hospitalLinkGov: "治理宪章（第三条）",
    hospitalLinkGovSub: "非临床可审计准则",
    hospitalLinkTracks: "4 类符合条件的微资助",
    hospitalLinkTracksSub: "৳3,500 - ৳48,000 BDT 乡村项目",
    applyText:
      "教师、邻居与志愿者可免费提名困难家庭或学校：教室照明与图书（৳3,500-৳15,000）、大学入学资助（৳8,000-৳18,000）、卫生厕所与门廊（৳20,000-৳30,000）、住房重建（৳35,000-৳48,000）。",
    applyLinkForm: "提交社区援助提名",
    applyLinkFormSub: "直连表单 → 地区核实",
    applyLinkTracks: "查看 4 类微资助及案例",
    applyLinkTracksSub: "预算范围与审核周期",
    foundersText:
      "We Do Charity 由 Ilias Ahmed (Sami)、Rabbi Miah、Mutasim Billah Mahin 与 Imtiaz Ahmed Dipto 于 2024 年 10 月创立，零薪资运营。总部：West Shewrapara, Mirpur 271, Dhaka 1216（+880 1726-021267 • ilias@wedocharity.com）。",
    foundersLinkTeam: "联合创始人与地区负责人",
    foundersLinkTeamSub: "达卡、锡拉杰甘杰、莫尔维巴扎尔与库什蒂亚",
    foundersLinkVol: "加入无偿志愿者网络",
    foundersLinkVolSub: "地区核验与校园公益",
    foundersLinkContact: "联系联合创始人办公室",
    foundersLinkContactSub: "米尔布尔总部与留言表",
    budgetMatchText: "找到 {count} 个金额不超过 ৳{num} BDT 的已审计项目：",
    searchMatchProj: "核实账本匹配项目 #{num}（{name}，{geo}，৳{raised} BDT）：",
    searchMatchStudy: "知识图谱中最相关的核实领域与实证研究：",
    fallbackText:
      "We Do Charity 运营 {count} 个已审计项目（共 ৳{raised} BDT，0% 管理费）、6 大支柱及 77 篇研究。欢迎询问天课、bKash/Nagad、地区、个案（Tara Banu、Dukhuni Aunty、Omar Faruk）或提名流程：",
    fallbackLinkProjects: "浏览全部 20 个核实项目",
    fallbackLinkProjectsSub: "分项预算与现场照片",
    fallbackLinkPillars: "六大人道影响力支柱",
    fallbackLinkPillarsSub: "住房、卫生、天课与教育",
    fallbackLinkDonate: "100% 直达捐赠",
    fallbackLinkDonateSub: "0% 手续费钱包与银行渠道",
  },
  hi: {
    closeAria: "चैट सहायक बंद करें",
    zakatSliderTitle: "इंटरैक्टिव 2.5% ज़कात कैलकुलेटर",
    zakatAssetsLabel: "संपत्ति:",
    zakatSliderAria: "BDT में ज़कात योग्य संपत्ति समायोजित करें",
    zakatDueLabel: "100% प्रत्यक्ष देय ज़कात:",
    copyBtn: "कॉपी",
    copiedBtn: "कॉपी हुआ",
    walletBkash: "bKash (पर्सनल/Send)",
    walletNagad: "Nagad (पर्सनल/Send)",
    walletBankSuffix: "खाता",
    zakatText:
      "100% प्रत्यक्ष ज़कात (तमलीक): ৳{base} BDT की ज़कात योग्य संपत्ति पर आपका वार्षिक 2.5% ज़कात ৳{due} BDT है। संस्थापक सभी कैश-आउट, होस्टिंग व यात्रा शुल्क स्वयं भरते हैं ताकि 100% (৳{due}) पात्र परिवारों तक पहुँचे:",
    zakatLinkPolicy: "ज़कात नीति एवं कैलकुलेटर",
    zakatLinkPolicySub: "100% तमलीक पृथक्करण (आरक्षित शेष ৳0)",
    zakatLinkR18: "अभियान #18: रमज़ान 2026 ज़कात (৳85,800)",
    zakatLinkR18Sub: "सिराजगंज प्रथम दिवस राशन ऑडिट",
    zakatLinkDonate: "अभी ज़कात दें (0% शुल्क)",
    zakatLinkDonateSub: "bKash, Nagad, Upay या City Bank",
    donateText:
      "0% प्रशासनिक शुल्क के साथ मोबाइल वॉलेट या City Bank से दान करें।{hint} कॉपी करने हेतु क्लिक करें और दान पृष्ठ पर संदर्भ आईडी जमा करें (2-12 घंटे में सत्यापन):",
    donateImpactHintShelter:
      " ৳{num} BDT का पूरा योगदान ज़मीन तक पहुँचता है (0 कटौती), जिससे स्वच्छ शौचालय और बरामदा स्थिरीकरण संभव है।",
    donateImpactHintRation:
      " ৳{num} BDT का पूरा योगदान ज़मीन तक पहुँचता है (0 कटौती), जिससे {packs} पारिवारिक राशन पैकेज तैयार होते हैं।",
    donateImpactHintKit:
      " ৳{num} BDT का पूरा योगदान आपातकालीन राशन या शीतकालीन थर्मल किट हेतु जाता है।",
    donateLinkPortal: "3-चरणीय दान एवं रसीद पोर्टल",
    donateLinkPortalSub: "अभियान चुनें और स्क्रीनशॉट अपलोड करें",
    donateLinkLedger: "लाइव पारदर्शिता लेजर देखें",
    donateLinkLedgerSub: "{count} अभियानों में ৳{raised} BDT सत्यापित",
    overheadText:
      "{count} पूर्ण अभियानों (अक्टूबर 2024 - 2026) में ৳{raised} BDT जुटाए गए और ৳{spent} BDT सीधे वितरित हुए। प्रशासनिक व्यय ৳0 (0%) है; होस्टिंग, शुल्क, यात्रा और ৳2,060 की बढ़ईगीरी अतिरिक्त लागत संस्थापक स्वयं वहन करते हैं।",
    overheadLinkReport: "2024-2026 वार्षिक ऑडिट रिपोर्ट",
    overheadLinkReportSub: "क्रमबद्ध P01-P20 मिलान तालिका",
    overheadLinkGov: "गवर्नेंस एवं गरिमा चार्टर",
    overheadLinkGovSub: "4 बाध्यकारी अनुच्छेद व Git लेजर",
    overheadLinkDash: "लाइव लेजर डैशबोर्ड",
    overheadLinkDashSub: "रीयल-टाइम अभियान योग",
    hospitalText:
      "जनवरी 2026 से (अनुच्छेद III), अनौपचारिक क्लिनिकल बिलों का लाइन-दर-लाइन ऑडिट संभव न होने से अस्पताल व ICU फ़ंडरेज़िंग बंद कर दी गई है। पुराना रिकॉर्ड (#2, ৳27,140) पारदर्शी रूप से संग्रहित है। वर्तमान सहायता आवास, शौचालय, कंबल, भोजन व शिक्षा पर केंद्रित है।",
    hospitalLinkGov: "गवर्नेंस चार्टर (अनुच्छेद III)",
    hospitalLinkGovSub: "गैर-क्लिनिकल ऑडिट नीति",
    hospitalLinkTracks: "4 पात्र माइक्रो-ग्रांट श्रेणियाँ",
    hospitalLinkTracksSub: "৳3,500 - ৳48,000 BDT ग्रामीण सहायता",
    applyText:
      "शिक्षक, पड़ोसी व स्वयंसेवक 4 श्रेणियों में निःशुल्क नामांकन भेज सकते हैं: कक्षा लाइट व पुस्तकालय (৳3,500-৳15,000), विश्वविद्यालय प्रवेश (৳8,000-৳18,000), स्वच्छ शौचालय (৳20,000-৳30,000) व पूर्ण आवास निर्माण (৳35,000-৳48,000)।",
    applyLinkForm: "सामुदायिक नामांकन जमा करें",
    applyLinkFormSub: "प्रत्यक्ष फ़ॉर्म → क्षेत्रीय जाँच",
    applyLinkTracks: "4 माइक्रो-ग्रांट श्रेणियाँ देखें",
    applyLinkTracksSub: "बजट सीमा व समय",
    foundersText:
      "अक्टूबर 2024 में इलियास अहमद (सामी), रब्बी मिया, मुतसिम बिल्लाह माहीन व इम्तियाज़ अहमद दीप्तो द्वारा स्थापित। शून्य वेतन। मुख्यालय: वेस्ट शेवड़ापाड़ा, मिरपुर 271, ढाका 1216 (+880 1726-021267 • ilias@wedocharity.com)।",
    foundersLinkTeam: "सह-संस्थापक व क्षेत्रीय प्रमुख",
    foundersLinkTeamSub: "ढाका, सिराजगंज, मौलवीबाज़ार व कुष्टिया",
    foundersLinkVol: "निःस्वार्थ स्वयंसेवक नेटवर्क",
    foundersLinkVolSub: "ज़िला सत्यापन व कैंपस अभियान",
    foundersLinkContact: "सह-संस्थापक डेस्क से संपर्क",
    foundersLinkContactSub: "मिरपुर मुख्यालय व पूछताछ फ़ॉर्म",
    budgetMatchText: "৳{num} BDT तक के {count} ऑडिटेड अभियान मिले:",
    searchMatchProj: "सत्यापित लेजर मिलान: अभियान #{num} ({name}, {geo}, ৳{raised} BDT):",
    searchMatchStudy: "नॉलेज ग्राफ़ से सर्वाधिक प्रासंगिक हब व शोध:",
    fallbackText:
      "We Do Charity {count} ऑडिटेड अभियान (৳{raised} BDT, 0% शुल्क), 6 स्तंभ व 77 लेख संचालित करती है। ज़कात, bKash/Nagad, ज़िले, मामलों (तारा बानू, दुखुनी आंटी, उमर फ़ारूक) या नामांकन के बारे में पूछें:",
    fallbackLinkProjects: "सभी 20 सत्यापित अभियान देखें",
    fallbackLinkProjectsSub: "विस्तृत बजट व फ़ील्ड फ़ोटो",
    fallbackLinkPillars: "छह मानवीय प्रभाव स्तंभ",
    fallbackLinkPillarsSub: "आवास, स्वच्छता, ज़कात व शिक्षा",
    fallbackLinkDonate: "100% सीधे दान करें",
    fallbackLinkDonateSub: "0% शुल्क मोबाइल व बैंक माध्यम",
  },
  pt: {
    closeAria: "Fechar assistente",
    zakatSliderTitle: "Calculadora Interativa Zakat 2,5%",
    zakatAssetsLabel: "Ativos:",
    zakatSliderAria: "Ajustar ativos sujeitos a Zakat em BDT",
    zakatDueLabel: "Zakat 100% Direto:",
    copyBtn: "Copiar",
    copiedBtn: "Copiado",
    walletBkash: "bKash (Pessoal/Envio)",
    walletNagad: "Nagad (Pessoal/Envio)",
    walletBankSuffix: "Cta.",
    zakatText:
      "Zakat 100% Direto (Tamlik): sobre ৳{base} BDT em ativos líquidos, seu Zakat anual (2,5%) é ৳{due} BDT. Os fundadores cobrem saques, hospedagem e viagens para que 100% (৳{due}) chegue às famílias verificadas:",
    zakatLinkPolicy: "Política Zakat e Calculadora",
    zakatLinkPolicySub: "Segregação Tamlik (৳0 em reserva)",
    zakatLinkR18: "Campanha #18: Zakat Ramadã 2026 (৳85,800)",
    zakatLinkR18Sub: "Auditoria Dia 1 em Sirajganj",
    zakatLinkDonate: "Cumprir Zakat (0% Taxa)",
    zakatLinkDonateSub: "bKash, Nagad, Upay ou City Bank",
    donateText:
      "Contribua com 0% de taxa via carteira móvel ou City Bank.{hint} Toque para copiar e envie sua referência na página Doar (verificação 2-12h):",
    donateImpactHintShelter:
      " Sua contribuição de ৳{num} BDT chega integral (0 desconto), financiando banheiro de concreto e estabilização da varanda.",
    donateImpactHintRation:
      " Sua contribuição de ৳{num} BDT chega integral (0 desconto), garantindo {packs} cestas familiares de 20 itens.",
    donateImpactHintKit:
      " Sua contribuição de ৳{num} BDT chega integral (0 desconto) para alimentos de emergência ou kits de inverno.",
    donateLinkPortal: "Portal de Doação em 3 Etapas",
    donateLinkPortalSub: "Escolha a campanha e envie o comprovante",
    donateLinkLedger: "Ver Livro de Transparência",
    donateLinkLedgerSub: "৳{raised} BDT verificados em {count} campanhas",
    overheadText:
      "Em {count} campanhas concluídas (out 2024 - 2026), a We Do Charity arrecadou ৳{raised} BDT e repassou ৳{spent} BDT diretamente. O custo administrativo é ৳0 (0%): os fundadores pagam hospedagem, taxas e viagens, incluindo ৳2,060 BDT extras de carpintaria.",
    overheadLinkReport: "Relatório Anual de Auditoria 2024-2026",
    overheadLinkReportSub: "Conciliação cronológica P01-P20",
    overheadLinkGov: "Carta de Governança e Dignidade",
    overheadLinkGovSub: "4 artigos vinculantes e registro Git",
    overheadLinkDash: "Painel do Razão ao Vivo",
    overheadLinkDashSub: "Totais em tempo real",
    hospitalText:
      "Desde janeiro de 2026 (Artigo III), encerramos arrecadações hospitalares e de UTI pois contas clínicas informais não permitem auditoria item a item. O histórico (#2, ৳27,140) segue público e as microsubvenções focam em habitação, latrinas, inverno, alimentos e universidade.",
    hospitalLinkGov: "Carta de Governança (Artigo III)",
    hospitalLinkGovSub: "Mandato não clínico auditável",
    hospitalLinkTracks: "4 Linhas de Microsubvenção",
    hospitalLinkTracksSub: "Intervenções de ৳3,500 a ৳48,000 BDT",
    applyText:
      "Professores, vizinhos e voluntários podem indicar famílias ou escolas gratuitamente em 4 linhas: Iluminação e Biblioteca (৳3,500-৳15,000), Matrícula Universitária (৳8,000-৳18,000), Latrina e Varanda (৳20,000-৳30,000) e Reconstrução (৳35,000-৳48,000).",
    applyLinkForm: "Enviar Indicação Comunitária",
    applyLinkFormSub: "Formulário direto e checagem regional",
    applyLinkTracks: "Ver 4 Linhas e Precedentes",
    applyLinkTracksSub: "Faixas de orçamento e prazos",
    foundersText:
      "Fundada em outubro de 2024 por Ilias Ahmed (Sami), Rabbi Miah, Mutasim Billah Mahin e Imtiaz Ahmed Dipto. Zero salários. Sede: West Shewrapara, Mirpur 271, Dhaka 1216 (+880 1726-021267 • ilias@wedocharity.com).",
    foundersLinkTeam: "Cofundadores e Líderes Regionais",
    foundersLinkTeamSub: "Daca, Sirajganj, Moulvibazar e Kushtia",
    foundersLinkVol: "Rede de Voluntários sem Remuneração",
    foundersLinkVolSub: "Verificadores locais e campus",
    foundersLinkContact: "Contatar Mesa dos Cofundadores",
    foundersLinkContactSub: "Sede Mirpur e formulário direto",
    budgetMatchText: "Encontradas {count} campanhas auditadas até ৳{num} BDT:",
    searchMatchProj: "Registro verificado ancorado na Campanha #{num} ({name}, ৳{raised} BDT em {geo}):",
    searchMatchStudy: "Pilares e estudos verificados mais relevantes:",
    fallbackText:
      "A We Do Charity conduz {count} campanhas auditadas (৳{raised} BDT, 0% taxa), 6 pilares e 77 publicações. Pergunte sobre Zakat, bKash/Nagad, distritos, casos (Tara Banu, Dukhuni Aunty, Omar Faruk) ou indicações:",
    fallbackLinkProjects: "Explorar as 20 Campanhas Verificadas",
    fallbackLinkProjectsSub: "Orçamentos detalhados e fotos",
    fallbackLinkPillars: "Seis Pilares de Impacto",
    fallbackLinkPillarsSub: "Habitação, WASH, Zakat e Educação",
    fallbackLinkDonate: "Doar 100% Diretamente",
    fallbackLinkDonateSub: "Canais móveis e banco com 0% taxa",
  },
};

export function getChatbotTemplates(
  locale: LocaleCode = "en"
): ChatbotReplyTemplates {
  return CHATBOT_TEMPLATES[locale] || CHATBOT_TEMPLATES.en;
}
