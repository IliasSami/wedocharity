import type { LocaleCode } from "./config";

export interface ProjectDetailStrings {
  backToProjects: string;
  campaignTag: string;
  verifiedDocPrefix: string;
  zeroFeeBanner: string;
  alternativeIdentity: string;
  allTab: string;
  storyTab: string;
  financeTab: string;
  mediaTab: string;
  coreNeed: string;
  impactCreated: string;
  spotlight: string;
  financeTitle: string;
  financeDesc: string;
  expenseItem: string;
  disbursement: string;
  totalDisbursed: string;
  verifiedRaisedLabel: string;
  directFieldSpendLabel: string;
  adminOverheadLabel: string;
  auditedCostLabel: string;
  subInitiatives: string;
  target: string;
  raised: string;
  familiesServed: string;
  beneficiaries: string;
  packageContents: string;
  assessmentNote: string;
  mediaTitle: string;
  mediaDesc: string;
  mediaHash: string;
  inspectAllMedia: string;
  auditTitle: string;
  fundraisingTarget: string;
  totalDeployments: string;
  beneficiariesAssisted: string;
  fieldGeography: string;
  timeline: string;
  contextImpact: string;
  calcDesc: string;
  contributionSize: string;
  equivalentOutcome: string;
  btnGeneral: string;
  ctxWinter: string;
  ctxRamadan: string;
  ctxEducation: string;
  ctxShelter: string;
}

export const PROJECT_DETAIL_STRINGS: Record<LocaleCode, ProjectDetailStrings> = {
  en: {
    backToProjects: "All Verified Campaigns",
    campaignTag: "CAMPAIGN",
    verifiedDocPrefix: "Verified Campaign #{num} Documentation",
    zeroFeeBanner: "100% DIRECT DISBURSEMENT • 0% ADMIN DEDUCTION",
    alternativeIdentity: "Beneficiary Alias: ",
    allTab: "Full Audit View",
    storyTab: "Story & Outcomes",
    financeTab: "Financial Ledger",
    mediaTab: "Field Media",
    coreNeed: "Verified Field Need",
    impactCreated: "Audited Outcome",
    spotlight: "Beneficiary Case Record",
    financeTitle: "Itemized Financial Ledger",
    financeDesc:
      "Every Taka disbursed is reconciled below. Zero administrative or gateway overhead was deducted.",
    expenseItem: "Line Item",
    disbursement: "Disbursed (BDT)",
    totalDisbursed: "Total Disbursed",
    verifiedRaisedLabel: "Verified Raised",
    directFieldSpendLabel: "Direct Field Spend",
    adminOverheadLabel: "Admin Overhead",
    auditedCostLabel: "Audited Cost",
    subInitiatives: "Campaign Sub-Allocations",
    target: "Target",
    raised: "Raised",
    familiesServed: "Families Served",
    beneficiaries: "Beneficiaries",
    packageContents: "Verified Package Contents",
    assessmentNote: "Field Coordinator Note",
    mediaTitle: "On-Ground Photographic & Video Evidence",
    mediaDesc:
      "Authentic field records documented by regional coordinators under our Dignity Charter.",
    mediaHash: "Record #",
    inspectAllMedia: "Inspect All {count} Field Records",
    auditTitle: "Campaign Audit Summary",
    fundraisingTarget: "Initial Target",
    totalDeployments: "Verified Raised",
    beneficiariesAssisted: "Beneficiaries Reached",
    fieldGeography: "Operations Geography",
    timeline: "Execution Window",
    contextImpact: "Field Purchasing Power Simulator",
    calcDesc:
      "Adjust the slider to inspect what an equivalent 100% direct contribution funds on the ground.",
    contributionSize: "Contribution Size",
    equivalentOutcome: "Field Equivalent",
    btnGeneral: "Contribute 100% Directly",
    ctxWinter:
      "Funds approximately {n} high-GSM winter thermal packages (@ ৳556 audited benchmark).",
    ctxRamadan:
      "Provides {n} wholesale family staple & hydration rations (@ ৳980 audited unit cost).",
    ctxEducation:
      "Equips rural study halls with {n} rechargeable backup LED units or direct student fee coverage.",
    ctxShelter:
      "Covers {n}% of a comparable rural shelter or concrete ring-slab sanitation build at 0% overhead.",
  },
  bn: {
    backToProjects: "সকল যাচাইকৃত প্রকল্প",
    campaignTag: "ক্যাম্পেইন",
    verifiedDocPrefix: "যাচাইকৃত ক্যাম্পেইন #{num} নথিপত্র",
    zeroFeeBanner: "১০০% সরাসরি বিতরণ • ০% প্রশাসনিক কর্তন",
    alternativeIdentity: "বিকল্প নাম: ",
    allTab: "সম্পূর্ণ অডিট ভিউ",
    storyTab: "বিবরণ ও ফলাফল",
    financeTab: "আর্থিক হিসাব",
    mediaTab: "মাঠ পর্যায়ের চিত্র",
    coreNeed: "মূল প্রয়োজনীয়তা",
    impactCreated: "বাস্তবায়িত ফলাফল",
    spotlight: "কেস বিবরণী",
    financeTitle: "বিস্তারিত আর্থিক লেজার",
    financeDesc:
      "প্রতিটি টাকার হিসাব নিচে স্বচ্ছভাবে দেওয়া হলো। কোনো পরিচালনা ব্যয় কাটা হয়নি।",
    expenseItem: "খরচের খাত",
    disbursement: "বিতরণ (টাকা)",
    totalDisbursed: "সর্বমোট ব্যয়",
    verifiedRaisedLabel: "মোট সংগৃহীত",
    directFieldSpendLabel: "সরাসরি মাঠ ব্যয়",
    adminOverheadLabel: "প্রশাসনিক ব্যয়",
    auditedCostLabel: "নিরীক্ষিত ব্যয়",
    subInitiatives: "উপ-উদ্যোগসমূহ",
    target: "লক্ষ্যমাত্রা",
    raised: "সংগৃহীত",
    familiesServed: "উপকারভোগী পরিবার",
    beneficiaries: "সুবিধাভোগী",
    packageContents: "প্যাকেজের উপাদানসমূহ",
    assessmentNote: "মাঠ সমন্বয়কারীর নোট",
    mediaTitle: "মাঠ পর্যায়ের প্রমাণাদি",
    mediaDesc:
      "আমাদের আঞ্চলিক স্বেচ্ছাসেবকদের দ্বারা সংগৃহীত বাস্তব ছবি ও ভিডিও।",
    mediaHash: "রেকর্ড #",
    inspectAllMedia: "সকল {count}টি মাঠ পর্যায়ের রেকর্ড দেখুন",
    auditTitle: "অডিট সারসংক্ষেপ",
    fundraisingTarget: "লক্ষ্যমাত্রা",
    totalDeployments: "মোট সংগৃহীত",
    beneficiariesAssisted: "সহায়তাপ্রাপ্ত ব্যক্তি",
    fieldGeography: "এলাকা",
    timeline: "সময়কাল",
    contextImpact: "মাঠ পর্যায়ের ক্রয়ক্ষমতা",
    calcDesc:
      "সমপরিমাণ ১০০% সরাসরি অনুদান মাঠ পর্যায়ে কী প্রভাব ফেলে তা দেখুন।",
    contributionSize: "অনুদানের পরিমাণ",
    equivalentOutcome: "সমতুল্য প্রভাব",
    btnGeneral: "১০০% সরাসরি অনুদান দিন",
    ctxWinter:
      "প্রায় {n}টি উচ্চ-জিএসএম কম্বল বা শীতবস্ত্র প্যাকেজ বিতরণ করা সম্ভব (@ ৳৫৫৬)।",
    ctxRamadan:
      "প্রায় {n}টি পরিবারের পূর্ণাঙ্গ ইফতার/রমজান রেশন প্যাকেজ নিশ্চিত করে (@ ৳৯৮০)।",
    ctxEducation:
      "মাদ্রাসার শিক্ষার্থীদের জন্য প্রায় {n}টি রিচার্জেবল ব্যাকআপ এলইডি লাইট বা শিক্ষা উপকরণ নিশ্চিত করে।",
    ctxShelter:
      "এই মানের একটি সম্পূর্ণ গ্রামীণ গৃহ বা স্যানিটেশন প্রকল্পের প্রায় {n}% উপকরণ ব্যয় বহন করে।",
  },
  ar: {
    backToProjects: "جميع الحملات الموثقة",
    campaignTag: "حملة",
    verifiedDocPrefix: "توثيق الحملة المعتمد #{num}",
    zeroFeeBanner: "صرف مباشر 100% • 0% خصم إداري",
    alternativeIdentity: "الاسم المستعار: ",
    allTab: "العرض الكامل للتدقيق",
    storyTab: "القصة والنتائج",
    financeTab: "السجل المالي",
    mediaTab: "التوثيق الميداني",
    coreNeed: "الاحتياج الميداني الموثق",
    impactCreated: "النتيجة المدققة",
    spotlight: "ملف الحالة المستفيدة",
    financeTitle: "السجل المالي التفصيلي",
    financeDesc:
      "كل تاكا مصروفة موثقة أدناه بدون أي خصم إداري أو رسوم بوابات دفع.",
    expenseItem: "البند",
    disbursement: "المصروف (تاكا)",
    totalDisbursed: "إجمالي المصروف",
    verifiedRaisedLabel: "المبلغ الموثق",
    directFieldSpendLabel: "الإنفاق الميداني المباشر",
    adminOverheadLabel: "النفقات الإدارية",
    auditedCostLabel: "التكلفة المدققة",
    subInitiatives: "التخصيصات الفرعية للحملة",
    target: "المستهدف",
    raised: "المجموع",
    familiesServed: "الأسر المستفيدة",
    beneficiaries: "المستفيدون",
    packageContents: "محتويات الحزمة الموثقة",
    assessmentNote: "ملاحظة المنسق الميداني",
    mediaTitle: "التوثيق المرئي الميداني بالصور والفيديو",
    mediaDesc: "سجلات ميدانية حقيقية موثقة وفق ميثاق كرامة المستفيدين.",
    mediaHash: "سجل #",
    inspectAllMedia: "استعرض جميع السجلات الميدانية ({count})",
    auditTitle: "ملخص تدقيق الحملة",
    fundraisingTarget: "الهدف الأولي",
    totalDeployments: "المبلغ الموثق",
    beneficiariesAssisted: "المستفيدون",
    fieldGeography: "نطاق العمليات",
    timeline: "فترة التنفيذ",
    contextImpact: "محاكي القوة الشرائية الميدانية",
    calcDesc:
      "حرك المؤشر لمعرفة ما يحققه التبرع المباشر بنسبة 100% على أرض الواقع.",
    contributionSize: "قيمة المساهمة",
    equivalentOutcome: "الأثر الميداني المكافئ",
    btnGeneral: "ساهم بنسبة 100% مباشرة",
    ctxWinter:
      "يمول تقريباً {n} حزمة تدفئة شتوية عالية الكثافة (@ 556 تاكا).",
    ctxRamadan:
      "يوفر {n} حصة غذائية وإفطار عائلية بسعر الجملة (@ 980 تاكا).",
    ctxEducation:
      "يزود القاعات الدراسية بـ {n} مصباح LED قابل لإعادة الشحن أو يغطي رسوم الطلاب.",
    ctxShelter:
      "يغطي {n}% من تكلفة مأوى ريفي أو مرحاض صحي خرساني مماثل دون أي نفقات إدارية.",
  },
  es: {
    backToProjects: "Todas las Campañas Verificadas",
    campaignTag: "CAMPAÑA",
    verifiedDocPrefix: "Documentación Verificada Campaña #{num}",
    zeroFeeBanner: "100% DESEMBOLSO DIRECTO • 0% DEDUCCIÓN ADMIN",
    alternativeIdentity: "Alias del Beneficiario: ",
    allTab: "Vista Completa de Auditoría",
    storyTab: "Historia y Resultados",
    financeTab: "Libro Financiero",
    mediaTab: "Evidencia de Campo",
    coreNeed: "Necesidad Verificada",
    impactCreated: "Resultado Auditado",
    spotlight: "Registro del Caso",
    financeTitle: "Libro Financiero Detallado",
    financeDesc:
      "Cada Taka desembolsada se concilia abajo. No se descontó ningún gasto administrativo ni comisión.",
    expenseItem: "Partida",
    disbursement: "Desembolsado (BDT)",
    totalDisbursed: "Total Desembolsado",
    verifiedRaisedLabel: "Recaudado Verificado",
    directFieldSpendLabel: "Gasto Directo",
    adminOverheadLabel: "Gasto Administrativo",
    auditedCostLabel: "Costo Auditado",
    subInitiatives: "Subasignaciones de la Campaña",
    target: "Meta",
    raised: "Recaudado",
    familiesServed: "Familias Atendidas",
    beneficiaries: "Beneficiarios",
    packageContents: "Contenido Verificado del Paquete",
    assessmentNote: "Nota del Coordinador",
    mediaTitle: "Evidencia Fotográfica y en Video",
    mediaDesc:
      "Registros reales documentados por coordinadores regionales bajo nuestra Carta de Dignidad.",
    mediaHash: "Registro #",
    inspectAllMedia: "Ver los {count} Registros de Campo",
    auditTitle: "Resumen de Auditoría",
    fundraisingTarget: "Meta Inicial",
    totalDeployments: "Recaudado Verificado",
    beneficiariesAssisted: "Beneficiarios Alcanzados",
    fieldGeography: "Área de Operación",
    timeline: "Periodo de Ejecución",
    contextImpact: "Simulador de Poder Adquisitivo",
    calcDesc:
      "Ajuste el deslizador para ver qué financia una contribución 100% directa en campo.",
    contributionSize: "Monto de Contribución",
    equivalentOutcome: "Equivalente en Campo",
    btnGeneral: "Contribuir 100% Directo",
    ctxWinter:
      "Financia aproximadamente {n} paquetes térmicos de invierno (@ ৳556 auditado).",
    ctxRamadan:
      "Proporciona {n} raciones familiares al por mayor (@ ৳980 auditado).",
    ctxEducation:
      "Equipa aulas rurales con {n} lámparas LED recargables o matrícula estudiantil.",
    ctxShelter:
      "Cubre el {n}% de un refugio rural o letrina sanitaria de hormigón con 0% comisión.",
  },
  fr: {
    backToProjects: "Toutes les Campagnes Vérifiées",
    campaignTag: "CAMPAGNE",
    verifiedDocPrefix: "Documentation Vérifiée Campagne #{num}",
    zeroFeeBanner: "100 % VERSÉ EN DIRECT • 0 % FRAIS ADMIN",
    alternativeIdentity: "Alias du Bénéficiaire : ",
    allTab: "Audit Complet",
    storyTab: "Récit & Résultats",
    financeTab: "Registre Financier",
    mediaTab: "Médias de Terrain",
    coreNeed: "Besoin Vérifié",
    impactCreated: "Résultat Audité",
    spotlight: "Dossier du Cas",
    financeTitle: "Registre Financier Détaillé",
    financeDesc:
      "Chaque Taka déboursée est rapprochée ci-dessous. Aucun frais administratif n'a été prélevé.",
    expenseItem: "Poste",
    disbursement: "Déboursé (BDT)",
    totalDisbursed: "Total Déboursé",
    verifiedRaisedLabel: "Collecté Vérifié",
    directFieldSpendLabel: "Dépense Directe",
    adminOverheadLabel: "Frais Admin",
    auditedCostLabel: "Coût Audité",
    subInitiatives: "Sous-Allocations",
    target: "Objectif",
    raised: "Collecté",
    familiesServed: "Familles Aidées",
    beneficiaries: "Bénéficiaires",
    packageContents: "Contenu Vérifié du Colis",
    assessmentNote: "Note du Coordinateur",
    mediaTitle: "Preuves Photo & Vidéo de Terrain",
    mediaDesc:
      "Archives authentiques collectées sous notre Charte de Dignité.",
    mediaHash: "Archive #",
    inspectAllMedia: "Voir les {count} Archives de Terrain",
    auditTitle: "Résumé d'Audit",
    fundraisingTarget: "Objectif Initial",
    totalDeployments: "Collecté Vérifié",
    beneficiariesAssisted: "Bénéficiaires",
    fieldGeography: "Zone d'Action",
    timeline: "Période",
    contextImpact: "Simulateur de Pouvoir d'Achat",
    calcDesc:
      "Ajustez le curseur pour voir ce que finance un don 100 % direct sur le terrain.",
    contributionSize: "Montant du Don",
    equivalentOutcome: "Équivalent Terrain",
    btnGeneral: "Donner 100 % en Direct",
    ctxWinter:
      "Finance environ {n} kits thermiques d'hiver (@ ৳556 audité).",
    ctxRamadan:
      "Fournit {n} rations familiales de gros (@ ৳980 audité).",
    ctxEducation:
      "Équipe les salles d'étude de {n} lampes LED rechargeables ou frais de scolarité.",
    ctxShelter:
      "Couvre {n} % d'un abri rural ou d'une latrine sanitaire en béton à 0 % de frais.",
  },
  zh: {
    backToProjects: "所有经核实项目",
    campaignTag: "项目",
    verifiedDocPrefix: "项目 #{num} 核实档案",
    zeroFeeBanner: "100% 直达支出 • 0% 行政扣除",
    alternativeIdentity: "受助者保护别名：",
    allTab: "完整审计视图",
    storyTab: "背景与成果",
    financeTab: "财务明细",
    mediaTab: "实地影像",
    coreNeed: "经核实的实际需求",
    impactCreated: "审计交付成果",
    spotlight: "受助个案记录",
    financeTitle: "分项财务账本",
    financeDesc: "每一塔卡支出均在下表核对公示，零行政费或通道费扣除。",
    expenseItem: "支出科目",
    disbursement: "已支出（BDT）",
    totalDisbursed: "总支出",
    verifiedRaisedLabel: "核实筹款",
    directFieldSpendLabel: "一线直接支出",
    adminOverheadLabel: "行政费用",
    auditedCostLabel: "审计成本",
    subInitiatives: "子项目分配明细",
    target: "目标",
    raised: "已筹",
    familiesServed: "帮扶家庭",
    beneficiaries: "受益人数",
    packageContents: "核实物资清单",
    assessmentNote: "实地协调员备注",
    mediaTitle: "一线照片与视频实证",
    mediaDesc: "由地区协调员依尊严宪章拍摄的真实记录。",
    mediaHash: "记录 #",
    inspectAllMedia: "查看全部 {count} 条实地记录",
    auditTitle: "项目审计摘要",
    fundraisingTarget: "初始目标",
    totalDeployments: "核实筹款",
    beneficiariesAssisted: "受益人数",
    fieldGeography: "执行地区",
    timeline: "执行周期",
    contextImpact: "一线购买力模拟器",
    calcDesc: "拖动滑块了解等额 100% 直达捐款在一线的实际产出。",
    contributionSize: "捐赠金额",
    equivalentOutcome: "等效一线产出",
    btnGeneral: "100% 直达捐赠",
    ctxWinter: "可资助约 {n} 份高克重冬季保暖包（按 ৳556 审计基准）。",
    ctxRamadan: "可提供 {n} 份批发家庭主食与饮水补给包（按 ৳980 审计单价）。",
    ctxEducation: "可为乡村教室配备 {n} 盏充电应急 LED 灯或覆盖学生注册费。",
    ctxShelter: "在 0% 管理费下覆盖同类农村住房修缮或混凝土厕所约 {n}% 的材料费。",
  },
  hi: {
    backToProjects: "सभी सत्यापित अभियान",
    campaignTag: "अभियान",
    verifiedDocPrefix: "सत्यापित अभियान #{num} दस्तावेज़ीकरण",
    zeroFeeBanner: "100% प्रत्यक्ष वितरण • 0% प्रशासनिक कटौती",
    alternativeIdentity: "लाभार्थी उपनाम: ",
    allTab: "पूर्ण ऑडिट दृश्य",
    storyTab: "विवरण एवं परिणाम",
    financeTab: "वित्तीय लेजर",
    mediaTab: "क्षेत्रीय मीडिया",
    coreNeed: "सत्यापित आवश्यकता",
    impactCreated: "ऑडिटेड परिणाम",
    spotlight: "मामले का रिकॉर्ड",
    financeTitle: "विस्तृत वित्तीय लेजर",
    financeDesc:
      "खर्च किए गए प्रत्येक टका का हिसाब नीचे है। कोई प्रशासनिक शुल्क नहीं काटा गया।",
    expenseItem: "खर्च मद",
    disbursement: "वितरित (BDT)",
    totalDisbursed: "कुल वितरण",
    verifiedRaisedLabel: "सत्यापित संग्रह",
    directFieldSpendLabel: "प्रत्यक्ष क्षेत्रीय व्यय",
    adminOverheadLabel: "प्रशासनिक व्यय",
    auditedCostLabel: "ऑडिटेड लागत",
    subInitiatives: "अभियान उप-आवंटन",
    target: "लक्ष्य",
    raised: "एकत्रित",
    familiesServed: "लाभार्थी परिवार",
    beneficiaries: "लाभार्थी",
    packageContents: "सत्यापित पैकेज सामग्री",
    assessmentNote: "समन्वयक नोट",
    mediaTitle: "ज़मीनी फ़ोटो एवं वीडियो प्रमाण",
    mediaDesc: "हमारे गरिमा चार्टर के अंतर्गत क्षेत्रीय समन्वयकों द्वारा प्रलेखित।",
    mediaHash: "रिकॉर्ड #",
    inspectAllMedia: "सभी {count} क्षेत्रीय रिकॉर्ड देखें",
    auditTitle: "अभियान ऑडिट सारांश",
    fundraisingTarget: "प्रारंभिक लक्ष्य",
    totalDeployments: "सत्यापित संग्रह",
    beneficiariesAssisted: "लाभार्थी संख्या",
    fieldGeography: "संचालन क्षेत्र",
    timeline: "समय अवधि",
    contextImpact: "क्षेत्रीय क्रय-शक्ति सिम्युलेटर",
    calcDesc:
      "स्लाइडर से देखें कि 100% प्रत्यक्ष योगदान ज़मीन पर कितना प्रभाव डालता है।",
    contributionSize: "योगदान राशि",
    equivalentOutcome: "समतुल्य प्रभाव",
    btnGeneral: "100% सीधे दान करें",
    ctxWinter:
      "लगभग {n} शीतकालीन थर्मल पैकेज प्रदान करता है (@ ৳556 ऑडिटेड)।",
    ctxRamadan:
      "थोक दर पर {n} पारिवारिक खाद्य राशन प्रदान करता है (@ ৳980 ऑडिटेड)।",
    ctxEducation:
      "ग्रामीण अध्ययन कक्षों के लिए {n} रिचार्जेबल LED बल्ब या शुल्क सहायता।",
    ctxShelter:
      "0% शुल्क पर समान ग्रामीण आवास या स्वच्छ शौचालय लागत का {n}% कवर करता है।",
  },
  pt: {
    backToProjects: "Todas as Campanhas Verificadas",
    campaignTag: "CAMPANHA",
    verifiedDocPrefix: "Documentação Verificada Campanha #{num}",
    zeroFeeBanner: "100% REPASSE DIRETO • 0% DEDUÇÃO ADMIN",
    alternativeIdentity: "Alias do Beneficiário: ",
    allTab: "Visão Completa de Auditoria",
    storyTab: "História e Resultados",
    financeTab: "Livro Financeiro",
    mediaTab: "Mídia de Campo",
    coreNeed: "Necessidade Verificada",
    impactCreated: "Resultado Auditado",
    spotlight: "Registro do Caso",
    financeTitle: "Livro Financeiro Detalhado",
    financeDesc:
      "Cada Taka repassada está conciliada abaixo. Zero taxa administrativa descontada.",
    expenseItem: "Item",
    disbursement: "Repassado (BDT)",
    totalDisbursed: "Total Repassado",
    verifiedRaisedLabel: "Arrecadado Verificado",
    directFieldSpendLabel: "Gasto Direto",
    adminOverheadLabel: "Custo Admin",
    auditedCostLabel: "Custo Auditado",
    subInitiatives: "Subalocações da Campanha",
    target: "Meta",
    raised: "Arrecadado",
    familiesServed: "Famílias Atendidas",
    beneficiaries: "Beneficiários",
    packageContents: "Conteúdo Verificado do Pacote",
    assessmentNote: "Nota do Coordenador",
    mediaTitle: "Evidência em Foto e Vídeo",
    mediaDesc:
      "Registros autênticos coletados sob nossa Carta de Dignidade.",
    mediaHash: "Registro #",
    inspectAllMedia: "Ver Todos os {count} Registros",
    auditTitle: "Resumo da Auditoria",
    fundraisingTarget: "Meta Inicial",
    totalDeployments: "Arrecadado Verificado",
    beneficiariesAssisted: "Beneficiários",
    fieldGeography: "Área de Operação",
    timeline: "Período",
    contextImpact: "Simulador de Poder de Compra",
    calcDesc:
      "Ajuste o controle para ver o que uma contribuição 100% direta financia em campo.",
    contributionSize: "Valor da Contribuição",
    equivalentOutcome: "Equivalente em Campo",
    btnGeneral: "Contribuir 100% Diretamente",
    ctxWinter:
      "Financia cerca de {n} kits térmicos de inverno (@ ৳556 auditado).",
    ctxRamadan:
      "Fornece {n} cestas familiares no atacado (@ ৳980 auditado).",
    ctxEducation:
      "Equipa salas rurais com {n} lâmpadas LED recarregáveis ou matrícula.",
    ctxShelter:
      "Cobre {n}% de um abrigo rural ou banheiro de concreto com 0% de taxa.",
  },
};

export function getProjectDetailStrings(
  locale: LocaleCode = "en"
): ProjectDetailStrings {
  return PROJECT_DETAIL_STRINGS[locale] || PROJECT_DETAIL_STRINGS.en;
}
