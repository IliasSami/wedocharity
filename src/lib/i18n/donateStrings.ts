import type { LocaleCode } from "./config";

export interface DonateFaqItem {
  q: string;
  a: string;
}

export interface DonateStrings {
  badgeTop: string;
  title: string;
  description: string;
  step: string;
  campaignLabel: string;
  generalFund: string;
  selectAmount: string;
  customAmountPlaceholder: string;
  directFieldImpact: string;
  btnNextContact: string;
  billingTitle: string;
  billingDesc: string;
  donorName: string;
  namePlaceholder: string;
  emailAddr: string;
  mobileNum: string;
  btnBack: string;
  btnNextPayment: string;
  transferSubmitTitle: string;
  transferSubmitDesc: string;
  bankMethodLabel: string;
  walletLabel: string;
  copyWalletAria: string;
  copyAccountAria: string;
  walletInstructionLead: string;
  walletInstructionSend: string;
  walletInstructionOr: string;
  walletInstructionCashIn: string;
  walletInstructionOf: string;
  walletInstructionTo: string;
  bankAccountDetails: string;
  accName: string;
  accNumber: string;
  bankLabel: string;
  branchName: string;
  routingCode: string;
  swiftCode: string;
  trxIdLabelBank: string;
  trxIdLabelMobile: string;
  screenshotLabel: string;
  clickToUpload: string;
  dragDrop: string;
  imageAttached: string;
  processedName: string;
  processedWarning: string;
  btnConfirm: string;
  registeredTitle: string;
  pendingAudit: string;
  registeredDesc: string;
  receiptId: string;
  trxIdRef: string;
  methodLabel: string;
  targetAllocation: string;
  bdtAmount: string;
  btnDashboard: string;
  btnDonateAgain: string;
  photoCaption: string;
  trustCheckpoints: string;
  coFounderAudit: string;
  coFounderAuditDesc: string;
  zeroAdmin: string;
  zeroAdminDesc: string;
  manualFaqs: string;
  walletCopied: string;
  accNumCopied: string;
  errSelectAmount: string;
  errContactDetails: string;
  errValidPhone: string;
  errTrxId: string;
  errScreenshot: string;
  errLargeFile: string;
  errProcessFile: string;
  errConnectPortal: string;
  errGenericSubmit: string;
  presetDefault: string;
  presetLow: string;
  presetMedium: string;
  presetHigh: string;
  presetHuge: string;
  faqs: DonateFaqItem[];
}

export const DONATE_STRINGS: Record<LocaleCode, DonateStrings> = {
  en: {
    badgeTop: "100% Direct Disbursement • 0% Admin Fee",
    title: "Support Community Impact",
    description:
      "Choose a campaign, complete the transfer manually in your app, and enter your reference ID. Zero administrative cuts.",
    step: "Step {step} of 3",
    campaignLabel: "Select Campaign Target",
    generalFund: "General Support Fund (Distributed by Need)",
    selectAmount: "Select Amount (BDT)",
    customAmountPlaceholder: "Or enter custom amount in BDT",
    directFieldImpact: "Direct Field Impact",
    btnNextContact: "Next: Contact details",
    billingTitle: "Billing & Contact Information",
    billingDesc:
      "Please provide your details so we can send your verified email receipt.",
    donorName: "Donor Name",
    namePlaceholder: "Anisur Rahman",
    emailAddr: "Email Address",
    mobileNum: "Mobile Number",
    btnBack: "Back",
    btnNextPayment: "Next: Payment",
    transferSubmitTitle: "Transfer & Submit",
    transferSubmitDesc:
      "Complete the transfer manually and upload the screenshot below.",
    bankMethodLabel: "Bank",
    walletLabel: "Official Wallet Number",
    copyWalletAria: "Copy official wallet number",
    copyAccountAria: "Copy City Bank account number",
    walletInstructionLead: "Please complete a",
    walletInstructionSend: "Send Money",
    walletInstructionOr: "or",
    walletInstructionCashIn: "Cash In",
    walletInstructionOf: "of",
    walletInstructionTo: "to the {method} number above.",
    bankAccountDetails: "City Bank Account Details",
    accName: "Account Name:",
    accNumber: "Account Number:",
    bankLabel: "Bank:",
    branchName: "Branch Name:",
    routingCode: "Routing Code:",
    swiftCode: "Swift Code:",
    trxIdLabelBank: "Bank Reference / Receipt Number",
    trxIdLabelMobile: "Mobile Transaction ID (TrxID)",
    screenshotLabel: "Attach Screenshot",
    clickToUpload: "Click to upload",
    dragDrop: " or drag and drop",
    imageAttached: "Image Attached",
    processedName: "PNG, JPG, JPEG (Max 5MB)",
    processedWarning:
      "Note: Your screenshot will be automatically deleted from our servers once verified.",
    btnConfirm: "Confirm Donation",
    registeredTitle: "Donation Registered",
    pendingAudit: "Pending Manual Audit",
    registeredDesc:
      "Thank you! Your transaction reference and screenshot have been securely logged. Our co-founders will verify this against our live statements.",
    receiptId: "Receipt ID:",
    trxIdRef: "TrxID/Ref:",
    methodLabel: "Method:",
    targetAllocation: "Target allocation:",
    bdtAmount: "BDT Amount:",
    btnDashboard: "Transparency dashboard",
    btnDonateAgain: "Donate Again",
    photoCaption:
      "100% direct procurement • Campaign #18 Day-1 Ramadan Zakat Rations (Sirajganj)",
    trustCheckpoints: "Trust checkpoints",
    coFounderAudit: "Co-founder Audit",
    coFounderAuditDesc:
      "Your donation and screenshot are verified directly by our founders against bank statements before public logging.",
    zeroAdmin: "0% Administration Cuts",
    zeroAdminDesc:
      "Operating fees are fully covered by the founders. Every Taka reaches the field.",
    manualFaqs: "Manual Verification FAQs",
    walletCopied: "Wallet Number copied to clipboard!",
    accNumCopied: "Account Number copied to clipboard!",
    errSelectAmount: "Please select or enter a valid amount.",
    errContactDetails: "Please fill out your contact details.",
    errValidPhone: "Please enter a valid 11-digit Bangladeshi mobile number.",
    errTrxId: "Please enter the transaction reference / ID.",
    errScreenshot:
      "Please attach a screenshot of your transaction for verification.",
    errLargeFile: "File is too large. Please select an image under 5MB.",
    errProcessFile: "Failed to process image.",
    errConnectPortal: "Failed connecting to submission portal.",
    errGenericSubmit: "Submission failed. Please check your entries.",
    presetDefault:
      "Select or enter an amount to see the direct field impact.",
    presetLow:
      "৳{amount} BDT secures emergency food rations (rice, lentils, oil) for a vulnerable family for 1 week.",
    presetMedium:
      "৳{amount} BDT funds winter blankets and warm jackets for multiple families or covers a year of study books.",
    presetHigh:
      "৳{amount} BDT secures major structural materials (iron sheets, cement posts) to rehabilitate a broken house.",
    presetHuge:
      "৳{amount} BDT covers critical grassroots sanitization work, like building a concrete sanitary toilet unit.",
    faqs: [
      {
        q: "Why is donation verification manual?",
        a: "To ensure absolute accuracy and bypass expensive merchant integration fees, our co-founders manually match each submitted Transaction ID against our live wallet/bank statements before approving and publishing to the public ledger.",
      },
      {
        q: "What is your 100% donation overhead-free policy?",
        a: "We Do Charity does not deduct server bills, bank withdrawal fees, administrative salaries, or travel costs from donations. 100% of every Taka you send goes directly to purchasing supplies and construction labor on the ground.",
      },
      {
        q: "When will my contribution appear on the public ledger?",
        a: "Once you submit your transaction slip, our team verifies it within 2-12 hours. Upon approval, you will receive a verified receipt email, and your contribution will appear on our live ledger dashboard.",
      },
    ],
  },
  bn: {
    badgeTop: "১০০% সরাসরি বিতরণ • ০% প্রশাসনিক ফি",
    title: "অনুদানে পাশে দাঁড়ান",
    description:
      "একটি নির্দিষ্ট ক্যাম্পেইন নির্বাচন করুন, আপনার মোবাইল অ্যাপ বা ব্যাংক থেকে ম্যানুয়ালি অর্থ পাঠান এবং ট্রানজেকশন রেফারেন্স/আইডি দিন। কোনো প্রশাসনিক চার্জ কাটা হবে না।",
    step: "ধাপ {step} (সর্বমোট ৩)",
    campaignLabel: "সাহায্যের খাত নির্বাচন করুন",
    generalFund: "সাধারণ সহায়তা তহবিল (প্রয়োজন অনুযায়ী বণ্টন)",
    selectAmount: "অনুদানের পরিমাণ নির্বাচন করুন (টাকা)",
    customAmountPlaceholder: "অথবা কাস্টম পরিমাণ টাইপ করুন (টাকা)",
    directFieldImpact: "মাঠ পর্যায়ে সরাসরি প্রভাব",
    btnNextContact: "পরবর্তী ধাপ: যোগাযোগের তথ্য",
    billingTitle: "অনুদাতা ও যোগাযোগের তথ্য",
    billingDesc:
      "অনুগ্রহ করে আপনার তথ্য দিন যাতে আমরা আপনার ইমেইলে ভেরিফাইড রসিদ পাঠাতে পারি।",
    donorName: "অনুদাতার নাম",
    namePlaceholder: "আনিসুর রহমান",
    emailAddr: "ইমেইল ঠিকানা",
    mobileNum: "মোবাইল নম্বর",
    btnBack: "পূর্ববর্তী",
    btnNextPayment: "পরবর্তী ধাপ: পেমেন্ট ও ভেরিফিকেশন",
    transferSubmitTitle: "অর্থ প্রেরণ ও সাবমিট",
    transferSubmitDesc:
      "নিচের নম্বরে অর্থ পাঠিয়ে ট্রানজেকশন স্ক্রিনশট এবং রেফারেন্স আইডি দিন।",
    bankMethodLabel: "ব্যাংক",
    walletLabel: "অফিসিয়াল ওয়ালেট নম্বর",
    copyWalletAria: "অফিসিয়াল ওয়ালেট নম্বর কপি করুন",
    copyAccountAria: "সিটি ব্যাংক অ্যাকাউন্ট নম্বর কপি করুন",
    walletInstructionLead: "অনুগ্রহ করে উপরের {method} নম্বরে",
    walletInstructionSend: "Send Money",
    walletInstructionOr: "অথবা",
    walletInstructionCashIn: "Cash In",
    walletInstructionOf: "করুন পরিমাণ:",
    walletInstructionTo: "।",
    bankAccountDetails: "সিটি ব্যাংক অ্যাকাউন্ট বিবরণ",
    accName: "অ্যাকাউন্টের নাম:",
    accNumber: "অ্যাকাউন্ট নম্বর:",
    bankLabel: "ব্যাংক:",
    branchName: "শাখার নাম:",
    routingCode: "রাউটিং কোড:",
    swiftCode: "সুইফট কোড:",
    trxIdLabelBank: "ব্যাংক রেফারেন্স / রসিদ নম্বর",
    trxIdLabelMobile: "মোবাইল ট্রানজেকশন আইডি (TrxID)",
    screenshotLabel: "স্ক্রিনশট আপলোড করুন",
    clickToUpload: "আপলোড করতে ক্লিক করুন",
    dragDrop: " অথবা ড্র্যাগ করে ছেড়ে দিন",
    imageAttached: "স্ক্রিনশট সংযুক্ত হয়েছে",
    processedName: "PNG, JPG, JPEG (সর্বোচ্চ ৫ মেগাবাইট)",
    processedWarning:
      "নোট: অনুদান ভেরিফাই হওয়া মাত্রই আপনার আপলোড করা স্ক্রিনশট সার্ভার থেকে স্থায়ীভাবে মুছে ফেলা হবে।",
    btnConfirm: "অনুদানের সত্যতা নিশ্চিত করুন",
    registeredTitle: "অনুদানের তথ্য সফলভাবে জমা হয়েছে",
    pendingAudit: "অডিট ও ভেরিফিকেশন পেন্ডিং",
    registeredDesc:
      "ধন্যবাদ! আপনার ট্রানজেকশন রেফারেন্স এবং স্ক্রিনশট সফলভাবে সংরক্ষণ করা হয়েছে। আমাদের সহ-প্রতিষ্ঠাতারা ব্যাংক স্টেটমেন্টের সাথে এটি যাচাই করবেন।",
    receiptId: "রসিদ আইডি:",
    trxIdRef: "TrxID/রেফারেন্স:",
    methodLabel: "মাধ্যম:",
    targetAllocation: "সাহায্যের লক্ষ্যবস্তু:",
    bdtAmount: "টাকার পরিমাণ:",
    btnDashboard: "লেজার ড্যাশবোর্ড দেখুন",
    btnDonateAgain: "আবার অনুদান দিন",
    photoCaption:
      "১০০% সরাসরি ক্রয় • ক্যাম্পেইন #১৮ ১ম রমজান যাকাত রেশন (সিরাজগঞ্জ)",
    trustCheckpoints: "নিরাপত্তা ও বিশ্বস্ততা",
    coFounderAudit: "প্রতিষ্ঠাতাদের দ্বারা সরাসরি অডিট",
    coFounderAuditDesc:
      "আপনার অনুদান এবং স্ক্রিনশটটি সরাসরি আমাদের সহ-প্রতিষ্ঠাতারা ব্যাংক বিবরণীর সাথে মিলিয়ে লেজারে যুক্ত করেন।",
    zeroAdmin: "০% প্রশাসনিক খরচ",
    zeroAdminDesc:
      "যাবতীয় প্রশাসনিক বা পরিচালনা খরচ সহ-প্রতিষ্ঠাতারা ব্যক্তিগত তহবিল থেকে বহন করেন। অনুদানের প্রতিটি টাকা মাঠ পর্যায়ে পৌঁছায়।",
    manualFaqs: "ভেরিফিকেশন সংক্রান্ত সাধারণ জিজ্ঞাসা",
    walletCopied: "ওয়ালেট নম্বর ক্লিপবোর্ডে কপি করা হয়েছে!",
    accNumCopied: "অ্যাকাউন্ট নম্বর ক্লিপবোর্ডে কপি করা হয়েছে!",
    errSelectAmount:
      "অনুগ্রহ করে একটি সঠিক অনুদানের পরিমাণ নির্বাচন বা টাইপ করুন।",
    errContactDetails: "অনুগ্রহ করে আপনার যোগাযোগের তথ্য পূরণ করুন।",
    errValidPhone:
      "অনুগ্রহ করে একটি সঠিক ১১-ডিজিটের বাংলাদেশী মোবাইল নম্বর দিন।",
    errTrxId: "অনুগ্রহ করে ট্রানজেকশন রেফারেন্স বা আইডি দিন।",
    errScreenshot:
      "অনুগ্রহ করে যাচাইকরণের জন্য আপনার লেনদেনের স্ক্রিনশট যুক্ত করুন।",
    errLargeFile:
      "ফাইল সাইজ খুব বড়। অনুগ্রহ করে ৫ মেগাবাইটের নিচের ছবি সিলেক্ট করুন।",
    errProcessFile: "ছবি প্রসেস করতে ব্যর্থ হয়েছে।",
    errConnectPortal: "সাবমিশন পোর্টালের সাথে সংযোগ স্থাপন করা যাচ্ছে না।",
    errGenericSubmit: "জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে তথ্যগুলো যাচাই করুন।",
    presetDefault: "মাঠ পর্যায়ে অনুদানের প্রভাব দেখতে একটি পরিমাণ নির্বাচন করুন।",
    presetLow:
      "৳{amount} টাকা দিয়ে একটি অসহায় পরিবারকে ১ সপ্তাহের জরুরি খাদ্য সামগ্রী (চাল, ডাল, তেল) দেওয়া সম্ভব।",
    presetMedium:
      "৳{amount} টাকা দিয়ে কয়েকটি পরিবারের জন্য শীতের কম্বল ও সোয়েটার অথবা ১ বছরের পড়াশোনার বই কেনা সম্ভব।",
    presetHigh:
      "৳{amount} টাকা দিয়ে গৃহহারা একটি পরিবারের ঘর মেরামতের জন্য মূল সামগ্রী (টিন, সিমেন্টের পিলার) কেনা সম্ভব।",
    presetHuge:
      "৳{amount} টাকা দিয়ে মাঠ পর্যায়ে একটি পাকা স্যানিটারি টয়লেট বা রি-হ্যাবিলিটেশন ইউনিট নির্মাণ করা সম্ভব।",
    faqs: [
      {
        q: "অনুদানের সত্যতা কেন ম্যানুয়ালি যাচাই করা হয়?",
        a: "অনুদানের প্রতিটি টাকার শতভাগ সঠিকতা বজায় রাখতে এবং বিভিন্ন পেমেন্ট গেটওয়ের অতিরিক্ত ফি পরিহার করতে আমাদের সহ-প্রতিষ্ঠাতারা সরাসরি ব্যাংক বা ওয়ালেট বিবরণীর সাথে আপনার আইডি মিলিয়ে সত্যতা যাচাই করেন এবং লেজারে যুক্ত করেন।",
      },
      {
        q: "১০০% প্রশাসনিক খরচ-মুক্ত নীতি কী?",
        a: "উই ডু চ্যারিটি অনুদানের টাকা থেকে কোনো সার্ভার বিল, ব্যাংক থেকে টাকা তোলার ফি, প্রশাসনিক কোনো খরচ বা স্বেচ্ছাসেবকদের যাতায়াত খরচ কাটে না। আপনার দান করা প্রতিটি টাকা সরাসরি নির্মাণ সামগ্রী বা মাঠ পর্যায়ের ত্রাণ সামগ্রী কিনতে ব্যয় করা হয়।",
      },
      {
        q: "আমার দেওয়া অনুদান কখন ড্যাশবোর্ডে প্রকাশিত হবে?",
        a: "আপনার অনুদানের তথ্য ও স্ক্রিনশট সাবমিট করার পর আমাদের টিম ২-১২ ঘণ্টার মধ্যে তা ব্যাংক স্টেটমেন্টের সাথে যাচাই করে অনুমোদন করে। অনুমোদিত হওয়া মাত্রই আপনার ইমেইলে ভেরিফাইড রসিদ চলে যাবে এবং লাইভ লেজার ড্যাশবোর্ডে যুক্ত হবে।",
      },
    ],
  },
  ar: {
    badgeTop: "صرف مباشر 100% • 0% رسوم إدارية",
    title: "ساهم في الأثر المجتمعي",
    description:
      "اختر حملة، وأتمم التحويل يدوياً من تطبيقك أو حسابك البنكي، ثم أدخل الرقم المرجعي. لا تُخصم أي رسوم إدارية.",
    step: "الخطوة {step} من 3",
    campaignLabel: "اختر الحملة المستهدفة",
    generalFund: "صندوق الدعم العام (يُوزع حسب الأولوية)",
    selectAmount: "اختر المبلغ (تاكا بنغلاديشية)",
    customAmountPlaceholder: "أو أدخل مبلغاً مخصصاً بالتاكا",
    directFieldImpact: "الأثر الميداني المباشر",
    btnNextContact: "التالي: بيانات التواصل",
    billingTitle: "بيانات المتبرع والتواصل",
    billingDesc:
      "يرجى إدخال بياناتك لنرسل لك إيصالاً رسمياً موثقاً عبر البريد الإلكتروني.",
    donorName: "اسم المتبرع",
    namePlaceholder: "أنيس الرحمن",
    emailAddr: "البريد الإلكتروني",
    mobileNum: "رقم الهاتف المحمول",
    btnBack: "رجوع",
    btnNextPayment: "التالي: التحويل والتحقق",
    transferSubmitTitle: "التحويل وتقديم الإثبات",
    transferSubmitDesc:
      "أكمل التحويل يدوياً وأرفق لقطة الشاشة والرقم المرجعي أدناه.",
    bankMethodLabel: "تحويل بنكي",
    walletLabel: "رقم المحفظة الرسمية",
    copyWalletAria: "نسخ رقم المحفظة الرسمية",
    copyAccountAria: "نسخ رقم حساب بنك سيتي",
    walletInstructionLead: "يرجى تنفيذ عملية",
    walletInstructionSend: "إرسال أموال (Send Money)",
    walletInstructionOr: "أو",
    walletInstructionCashIn: "إيداع (Cash In)",
    walletInstructionOf: "بمبلغ",
    walletInstructionTo: "إلى رقم {method} أعلاه.",
    bankAccountDetails: "تفاصيل حساب City Bank Ltd.",
    accName: "اسم الحساب:",
    accNumber: "رقم الحساب:",
    bankLabel: "البنك:",
    branchName: "الفرع:",
    routingCode: "رمز التوجيه:",
    swiftCode: "رمز سويفت:",
    trxIdLabelBank: "الرقم المرجعي البنكي / رقم الإيصال",
    trxIdLabelMobile: "معرّف معاملة المحفظة (TrxID)",
    screenshotLabel: "إرفاق لقطة الشاشة",
    clickToUpload: "انقر للرفع",
    dragDrop: " أو اسحب الملف وأفلته هنا",
    imageAttached: "تم إرفاق الصورة",
    processedName: "PNG أو JPG أو JPEG (بحد أقصى 5 ميجابايت)",
    processedWarning:
      "ملاحظة: تُحذف لقطة الشاشة تلقائياً من خوادمنا فور اكتمال التحقق من التحويل.",
    btnConfirm: "تأكيد التبرع",
    registeredTitle: "تم تسجيل التبرع بنجاح",
    pendingAudit: "بانتظار التدقيق اليدوي",
    registeredDesc:
      "شكراً لك! تم حفظ الرقم المرجعي ولقطة الشاشة بأمان. سيتحقق المؤسسون المشاركون من مطابقة العملية مع كشوف الحساب المباشرة.",
    receiptId: "رقم الإيصال:",
    trxIdRef: "الرقم المرجعي:",
    methodLabel: "الوسيلة:",
    targetAllocation: "التخصيص المستهدف:",
    bdtAmount: "المبلغ بالتاكا:",
    btnDashboard: "لوحة الشفافية المالية",
    btnDonateAgain: "التبرع مرة أخرى",
    photoCaption:
      "شراء مباشر 100% • الحملة #18 طرود زكاة اليوم الأول من رمضان (سراج غانج)",
    trustCheckpoints: "ضمانات الثقة والتدقيق",
    coFounderAudit: "تدقيق مباشر من المؤسسين",
    coFounderAuditDesc:
      "تتم مطابقة تبرعك ولقطة الشاشة مباشرة من قِبل المؤسسين مع كشوف البنك قبل النشر في السجل العلني.",
    zeroAdmin: "0% استقطاعات إدارية",
    zeroAdminDesc:
      "يغطي المؤسسون جميع رسوم التشغيل والتحويل شخصياً؛ كل تاكا تصل كاملة إلى الميدان.",
    manualFaqs: "أسئلة شائعة حول التحقق اليدوي",
    walletCopied: "تم نسخ رقم المحفظة إلى الحافظة!",
    accNumCopied: "تم نسخ رقم الحساب البنكي إلى الحافظة!",
    errSelectAmount: "يرجى اختيار أو إدخال مبلغ صحيح.",
    errContactDetails: "يرجى تعبئة بيانات التواصل كاملة.",
    errValidPhone: "يرجى إدخال رقم هاتف بنغلاديشي صحيح مكون من 11 رقماً.",
    errTrxId: "يرجى إدخال الرقم المرجعي أو معرّف العملية.",
    errScreenshot: "يرجى إرفاق لقطة شاشة لإثبات التحويل.",
    errLargeFile: "حجم الملف كبير جداً. يرجى اختيار صورة أقل من 5 ميجابايت.",
    errProcessFile: "تعذرت معالجة الصورة.",
    errConnectPortal: "تعذر الاتصال ببوابة الإرسال.",
    errGenericSubmit: "فشل الإرسال. يرجى مراجعة البيانات المدخلة.",
    presetDefault: "اختر أو أدخل مبلغاً لعرض الأثر الميداني المباشر.",
    presetLow:
      "يؤمن مبلغ ৳{amount} تاكا طرداً غذائياً طارئاً (أرز وعدس وزيت) لأسرة محتاجة لمدة أسبوع كامل.",
    presetMedium:
      "يمول مبلغ ৳{amount} تاكا بطانيات وملابس شتوية لعدة أسر أو يغطي كتب الطالب الدراسية لمدة عام.",
    presetHigh:
      "يوفر مبلغ ৳{amount} تاكا مواد إنشائية أساسية (ألواح صاج وأعمدة إسمنتية) لترميم منزل متضرر.",
    presetHuge:
      "يغطي مبلغ ৳{amount} تاكا أعمال صرف صحي ميدانية مثل إنشاء مرحاض صحي خرساني متكامل.",
    faqs: [
      {
        q: "لماذا يتم التحقق من التبرعات يدوياً؟",
        a: "لضمان الدقة المطلقة وتجنب عمولات بوابات الدفع المرتفعة، يطابق المؤسسون المشاركون كل رقم معاملة يدوياً مع كشوف الحساب المباشرة قبل اعتماده ونشره في السجل المفتوح.",
      },
      {
        q: "ماذا تعني سياسة 100% دون نفقات إدارية؟",
        a: "لا تخصم We Do Charity تكاليف الاستضافة أو رسوم السحب البنكي أو الرواتب أو التنقل من التبرعات؛ إذ تذهب 100% من كل تاكا مباشرة إلى الإمدادات والأعمال الميدانية.",
      },
      {
        q: "متى سيظهر تبرعي في السجل العلني؟",
        a: "بعد إرسال الإيصال، يراجعه فريقنا خلال 2 إلى 12 ساعة. وفور الاعتماد يصلك إيصال موثق بالبريد الإلكتروني ويُضاف المبلغ إلى لوحة السجل المفتوح.",
      },
    ],
  },
  es: {
    badgeTop: "100% Desembolso Directo • 0% Comisión Admin",
    title: "Apoye el Impacto Comunitario",
    description:
      "Elija una campaña, realice la transferencia manualmente en su app o banco e ingrese su ID de referencia. Cero deducciones administrativas.",
    step: "Paso {step} de 3",
    campaignLabel: "Seleccionar Campaña Destino",
    generalFund: "Fondo General de Apoyo (Según Necesidad)",
    selectAmount: "Seleccionar Monto (BDT)",
    customAmountPlaceholder: "O ingrese un monto personalizado en BDT",
    directFieldImpact: "Impacto Directo en Campo",
    btnNextContact: "Siguiente: Datos de contacto",
    billingTitle: "Información de Contacto",
    billingDesc:
      "Proporcione sus datos para enviarle su recibo verificado por correo electrónico.",
    donorName: "Nombre del Donante",
    namePlaceholder: "Anisur Rahman",
    emailAddr: "Correo Electrónico",
    mobileNum: "Número Móvil",
    btnBack: "Atrás",
    btnNextPayment: "Siguiente: Pago",
    transferSubmitTitle: "Transferir y Registrar",
    transferSubmitDesc:
      "Complete la transferencia manualmente y adjunte la captura de pantalla abajo.",
    bankMethodLabel: "Banco",
    walletLabel: "Número de Billetera Oficial",
    copyWalletAria: "Copiar número de billetera oficial",
    copyAccountAria: "Copiar número de cuenta de City Bank",
    walletInstructionLead: "Realice un",
    walletInstructionSend: "envío (Send Money)",
    walletInstructionOr: "o",
    walletInstructionCashIn: "depósito (Cash In)",
    walletInstructionOf: "por",
    walletInstructionTo: "al número {method} mostrado arriba.",
    bankAccountDetails: "Datos de Cuenta City Bank Ltd.",
    accName: "Titular:",
    accNumber: "Número de Cuenta:",
    bankLabel: "Banco:",
    branchName: "Sucursal:",
    routingCode: "Código de Ruta:",
    swiftCode: "Código SWIFT:",
    trxIdLabelBank: "Referencia Bancaria / Número de Recibo",
    trxIdLabelMobile: "ID de Transacción Móvil (TrxID)",
    screenshotLabel: "Adjuntar Captura",
    clickToUpload: "Haga clic para subir",
    dragDrop: " o arrastre y suelte",
    imageAttached: "Imagen Adjunta",
    processedName: "PNG, JPG, JPEG (Máx. 5MB)",
    processedWarning:
      "Nota: Su captura se elimina automáticamente de nuestros servidores tras verificarse.",
    btnConfirm: "Confirmar Donación",
    registeredTitle: "Donación Registrada",
    pendingAudit: "Pendiente de Auditoría Manual",
    registeredDesc:
      "Gracias. Su referencia y captura quedaron registradas de forma segura. Nuestros cofundadores las contrastarán con los extractos bancarios.",
    receiptId: "ID de Recibo:",
    trxIdRef: "TrxID/Ref:",
    methodLabel: "Método:",
    targetAllocation: "Asignación destino:",
    bdtAmount: "Monto BDT:",
    btnDashboard: "Panel de transparencia",
    btnDonateAgain: "Donar de Nuevo",
    photoCaption:
      "Compra 100% directa • Campaña #18 Raciones Zakat Día 1 Ramadán (Sirajganj)",
    trustCheckpoints: "Controles de confianza",
    coFounderAudit: "Auditoría de Cofundadores",
    coFounderAuditDesc:
      "Su donación y comprobante se verifican directamente con los extractos antes de publicarse en el libro abierto.",
    zeroAdmin: "0% Recortes Administrativos",
    zeroAdminDesc:
      "Los gastos operativos son cubiertos por los fundadores. Cada Taka llega íntegra al campo.",
    manualFaqs: "Preguntas sobre Verificación Manual",
    walletCopied: "Número de billetera copiado.",
    accNumCopied: "Número de cuenta copiado.",
    errSelectAmount: "Seleccione o ingrese un monto válido.",
    errContactDetails: "Complete todos sus datos de contacto.",
    errValidPhone:
      "Ingrese un número móvil válido de Bangladesh de 11 dígitos.",
    errTrxId: "Ingrese la referencia o ID de transacción.",
    errScreenshot:
      "Adjunte una captura de pantalla de su transacción para verificación.",
    errLargeFile: "El archivo supera los 5MB. Seleccione una imagen menor.",
    errProcessFile: "No se pudo procesar la imagen.",
    errConnectPortal: "No se pudo conectar con el portal de envío.",
    errGenericSubmit: "Error al enviar. Revise los datos ingresados.",
    presetDefault:
      "Seleccione o ingrese un monto para ver el impacto directo en campo.",
    presetLow:
      "৳{amount} BDT asegura alimentos básicos (arroz, lentejas, aceite) para una familia durante 1 semana.",
    presetMedium:
      "৳{amount} BDT financia mantas y abrigos de invierno o libros escolares de todo un año.",
    presetHigh:
      "৳{amount} BDT compra materiales estructurales (láminas de hierro y postes de cemento) para reparar una vivienda.",
    presetHuge:
      "৳{amount} BDT cubre obras sanitarias esenciales como un baño de hormigón completo.",
    faqs: [
      {
        q: "¿Por qué la verificación es manual?",
        a: "Para garantizar precisión total y evitar comisiones elevadas de pasarelas de pago, los cofundadores cotejan cada TrxID directamente con el extracto bancario antes de publicarlo.",
      },
      {
        q: "¿Qué implica la política de 0% gastos administrativos?",
        a: "We Do Charity no descuenta servidores, comisiones de retiro, salarios ni viajes. El 100% de cada Taka compra suministros y mano de obra local.",
      },
      {
        q: "¿Cuándo aparecerá mi aporte en el libro público?",
        a: "El equipo verifica cada comprobante en 2 a 12 horas. Tras la aprobación, recibirá un recibo por correo y verá su aporte en el panel en vivo.",
      },
    ],
  },
  fr: {
    badgeTop: "100 % Versé en Direct • 0 % Frais Admin",
    title: "Soutenir l'Action Communautaire",
    description:
      "Choisissez une campagne, effectuez le transfert manuellement depuis votre application ou banque, puis saisissez votre référence. Zéro frais administratif.",
    step: "Étape {step} sur 3",
    campaignLabel: "Choisir la Campagne Cible",
    generalFund: "Fonds de Soutien Général (Selon Besoin)",
    selectAmount: "Choisir le Montant (BDT)",
    customAmountPlaceholder: "Ou saisir un montant personnalisé en BDT",
    directFieldImpact: "Impact Direct sur le Terrain",
    btnNextContact: "Suivant : Coordonnées",
    billingTitle: "Coordonnées du Donateur",
    billingDesc:
      "Indiquez vos coordonnées afin de recevoir votre reçu officiel vérifié par e-mail.",
    donorName: "Nom du Donateur",
    namePlaceholder: "Anisur Rahman",
    emailAddr: "Adresse E-mail",
    mobileNum: "Numéro Mobile",
    btnBack: "Retour",
    btnNextPayment: "Suivant : Paiement",
    transferSubmitTitle: "Transférer et Soumettre",
    transferSubmitDesc:
      "Effectuez le virement manuellement puis importez la capture d'écran ci-dessous.",
    bankMethodLabel: "Banque",
    walletLabel: "Numéro de Portefeuille Officiel",
    copyWalletAria: "Copier le numéro de portefeuille officiel",
    copyAccountAria: "Copier le numéro de compte City Bank",
    walletInstructionLead: "Veuillez effectuer un",
    walletInstructionSend: "envoi (Send Money)",
    walletInstructionOr: "ou",
    walletInstructionCashIn: "dépôt (Cash In)",
    walletInstructionOf: "de",
    walletInstructionTo: "vers le numéro {method} ci-dessus.",
    bankAccountDetails: "Coordonnées City Bank Ltd.",
    accName: "Titulaire :",
    accNumber: "Numéro de Compte :",
    bankLabel: "Banque :",
    branchName: "Agence :",
    routingCode: "Code d'acheminement :",
    swiftCode: "Code SWIFT :",
    trxIdLabelBank: "Référence Bancaire / Numéro de Reçu",
    trxIdLabelMobile: "ID de Transaction Mobile (TrxID)",
    screenshotLabel: "Joindre la Capture",
    clickToUpload: "Cliquez pour importer",
    dragDrop: " ou glissez-déposez",
    imageAttached: "Image Jointe",
    processedName: "PNG, JPG, JPEG (Max 5 Mo)",
    processedWarning:
      "Note : Votre capture est automatiquement supprimée de nos serveurs après vérification.",
    btnConfirm: "Confirmer le Don",
    registeredTitle: "Don Enregistré",
    pendingAudit: "Audit Manuel en Attente",
    registeredDesc:
      "Merci. Votre référence et votre capture ont été enregistrées en sécurité. Nos cofondateurs vérifieront la transaction sur nos relevés en direct.",
    receiptId: "ID Reçu :",
    trxIdRef: "TrxID/Réf :",
    methodLabel: "Méthode :",
    targetAllocation: "Campagne cible :",
    bdtAmount: "Montant BDT :",
    btnDashboard: "Tableau de transparence",
    btnDonateAgain: "Faire un autre don",
    photoCaption:
      "Achat 100 % direct • Campagne #18 Rations Zakat Jour 1 Ramadan (Sirajganj)",
    trustCheckpoints: "Points de confiance",
    coFounderAudit: "Audit par les Cofondateurs",
    coFounderAuditDesc:
      "Votre don et votre justificatif sont contrôlés directement avec les relevés bancaires avant publication.",
    zeroAdmin: "0 % Frais Administratifs",
    zeroAdminDesc:
      "Les frais de fonctionnement sont couverts par les fondateurs. Chaque Taka va intégralement au terrain.",
    manualFaqs: "FAQ Vérification Manuelle",
    walletCopied: "Numéro de portefeuille copié.",
    accNumCopied: "Numéro de compte copié.",
    errSelectAmount: "Veuillez sélectionner ou saisir un montant valide.",
    errContactDetails: "Veuillez renseigner toutes vos coordonnées.",
    errValidPhone:
      "Veuillez saisir un numéro mobile bangladais valide à 11 chiffres.",
    errTrxId: "Veuillez saisir la référence ou l'ID de transaction.",
    errScreenshot:
      "Veuillez joindre une capture d'écran du virement pour vérification.",
    errLargeFile: "Fichier trop volumineux. Choisissez une image sous 5 Mo.",
    errProcessFile: "Échec du traitement de l'image.",
    errConnectPortal: "Impossible de joindre le portail de soumission.",
    errGenericSubmit: "Échec de l'envoi. Vérifiez vos saisies.",
    presetDefault:
      "Sélectionnez un montant pour visualiser l'impact direct sur le terrain.",
    presetLow:
      "৳{amount} BDT assure des vivres d'urgence (riz, lentilles, huile) pour une famille pendant 1 semaine.",
    presetMedium:
      "৳{amount} BDT finance couvertures et vêtements d'hiver ou une année de manuels scolaires.",
    presetHigh:
      "৳{amount} BDT achète tôles et poteaux en ciment pour consolider une habitation.",
    presetHuge:
      "৳{amount} BDT couvre un bloc sanitaire en béton complet sur le terrain.",
    faqs: [
      {
        q: "Pourquoi la vérification est-elle manuelle ?",
        a: "Pour garantir une exactitude totale et éviter les commissions des prestataires de paiement, nos cofondateurs rapprochent chaque TrxID des relevés bancaires réels avant publication.",
      },
      {
        q: "Que signifie la politique 100 % sans frais ?",
        a: "We Do Charity ne prélève aucun frais serveur, bancaire, salarial ni déplacement. 100 % de chaque Taka sert aux achats locaux.",
      },
      {
        q: "Quand mon don apparaîtra-t-il sur le registre ?",
        a: "Nos équipes vérifient sous 2 à 12 heures. Une fois validé, un reçu officiel vous est envoyé par e-mail et le registre public est mis à jour.",
      },
    ],
  },
  zh: {
    badgeTop: "100% 直达一线 • 0% 管理费",
    title: "支持社区公益行动",
    description:
      "选择目标项目，在您的手机钱包或银行应用内手动完成转账，然后填写交易参考号。零行政费扣除。",
    step: "第 {step} 步（共 3 步）",
    campaignLabel: "选择资助项目",
    generalFund: "通用公益基金（按紧急程度分配）",
    selectAmount: "选择金额（BDT 塔卡）",
    customAmountPlaceholder: "或输入自定义金额（BDT）",
    directFieldImpact: "一线直接影响",
    btnNextContact: "下一步：联系方式",
    billingTitle: "捐赠人联系信息",
    billingDesc: "请填写您的联系信息，以便我们向您发送经过核实的电子收据。",
    donorName: "捐赠人姓名",
    namePlaceholder: "Anisur Rahman",
    emailAddr: "电子邮箱",
    mobileNum: "手机号码",
    btnBack: "返回",
    btnNextPayment: "下一步：转账与凭证",
    transferSubmitTitle: "转账并提交凭证",
    transferSubmitDesc: "请手动完成转账，并在下方上传交易截图及参考号。",
    bankMethodLabel: "银行转账",
    walletLabel: "官方钱包号码",
    copyWalletAria: "复制官方钱包号码",
    copyAccountAria: "复制 City Bank 银行账号",
    walletInstructionLead: "请向上方 {method} 号码执行",
    walletInstructionSend: "转账 (Send Money)",
    walletInstructionOr: "或",
    walletInstructionCashIn: "存入 (Cash In)",
    walletInstructionOf: "金额：",
    walletInstructionTo: "。",
    bankAccountDetails: "City Bank Ltd. 银行账户详情",
    accName: "户名：",
    accNumber: "账号：",
    bankLabel: "银行：",
    branchName: "支行：",
    routingCode: "清算代码：",
    swiftCode: "SWIFT 代码：",
    trxIdLabelBank: "银行参考号 / 回执编号",
    trxIdLabelMobile: "手机钱包交易号 (TrxID)",
    screenshotLabel: "上传交易截图",
    clickToUpload: "点击上传",
    dragDrop: " 或拖拽文件到此处",
    imageAttached: "已附加截图",
    processedName: "PNG、JPG、JPEG（最大 5MB）",
    processedWarning: "说明：核实完成后，您的交易截图将自动从服务器永久删除。",
    btnConfirm: "确认提交捐赠",
    registeredTitle: "捐赠信息已登记",
    pendingAudit: "等待人工账单核验",
    registeredDesc:
      "感谢您的支持！您的交易参考号与截图已安全登记，联合创始人将与实时银行账单进行核对。",
    receiptId: "收据编号：",
    trxIdRef: "交易号/参考号：",
    methodLabel: "方式：",
    targetAllocation: "定向项目：",
    bdtAmount: "金额（BDT）：",
    btnDashboard: "查看公开账本",
    btnDonateAgain: "再次捐赠",
    photoCaption: "100% 直接采购 • 项目 #18 2026斋月首日天课口粮（锡拉杰甘杰）",
    trustCheckpoints: "透明与信任保障",
    coFounderAudit: "联合创始人直接审计",
    coFounderAuditDesc: "在公开登记前，每笔捐赠及截图均由创始人直接与银行流水核对。",
    zeroAdmin: "0% 行政管理费",
    zeroAdminDesc: "所有运营与提现手续费均由创始人私人承担，每一塔卡均全额用于一线。",
    manualFaqs: "人工核验常见问题",
    walletCopied: "已复制官方钱包号码。",
    accNumCopied: "已复制银行账号。",
    errSelectAmount: "请选择或输入有效金额。",
    errContactDetails: "请完整填写联系信息。",
    errValidPhone: "请输入有效的 11 位孟加拉国手机号码。",
    errTrxId: "请输入交易参考号或 TrxID。",
    errScreenshot: "请上传交易截图用于核验。",
    errLargeFile: "文件过大，请选择 5MB 以内的图片。",
    errProcessFile: "图片处理失败。",
    errConnectPortal: "无法连接提交服务。",
    errGenericSubmit: "提交失败，请检查填写内容。",
    presetDefault: "选择或输入金额以查看一线直接采购效果。",
    presetLow: "৳{amount} BDT 可为一个困难家庭提供 1 周的应急口粮（大米、扁豆、食用油）。",
    presetMedium: "৳{amount} BDT 可为多户家庭购置冬被保暖衣物，或覆盖全年学习用书。",
    presetHigh: "৳{amount} BDT 可采购铁皮屋顶与水泥立柱等关键修缮建材。",
    presetHuge: "৳{amount} BDT 可完成一座混凝土卫生厕所等关键基层卫生工程。",
    faqs: [
      {
        q: "为什么采用人工核验捐款？",
        a: "为确保绝对准确并免除高额第三方支付网关手续费，联合创始人会逐笔核对 TrxID 与实时银行流水，随后记入公开账本。",
      },
      {
        q: "什么是 100% 零管理费政策？",
        a: "We Do Charity 不从捐款中扣除服务器、银行提现、薪资或差旅费用，每一塔卡全部用于一线物资与本地施工。",
      },
      {
        q: "我的捐款何时会在公开账本显示？",
        a: "提交凭证后团队会在 2-12 小时内完成核验。通过后您将收到正式电子收据，并在公开仪表盘中看到该笔记录。",
      },
    ],
  },
  hi: {
    badgeTop: "100% प्रत्यक्ष वितरण • 0% प्रशासनिक शुल्क",
    title: "सामुदायिक सहायता में योगदान दें",
    description:
      "कोई अभियान चुनें, अपने ऐप या बैंक से मैनुअल ट्रांसफर करें और संदर्भ आईडी दर्ज करें। शून्य प्रशासनिक कटौती।",
    step: "चरण {step} / 3",
    campaignLabel: "लक्षित अभियान चुनें",
    generalFund: "सामान्य सहायता निधि (आवश्यकतानुसार वितरण)",
    selectAmount: "राशि चुनें (BDT)",
    customAmountPlaceholder: "या BDT में अपनी राशि दर्ज करें",
    directFieldImpact: "प्रत्यक्ष ज़मीनी प्रभाव",
    btnNextContact: "आगे: संपर्क विवरण",
    billingTitle: "दाता एवं संपर्क जानकारी",
    billingDesc:
      "कृपया अपना विवरण दें ताकि हम ईमेल पर सत्यापित रसीद भेज सकें।",
    donorName: "दाता का नाम",
    namePlaceholder: "अनीसुर रहमान",
    emailAddr: "ईमेल पता",
    mobileNum: "मोबाइल नंबर",
    btnBack: "पीछे",
    btnNextPayment: "आगे: भुगतान",
    transferSubmitTitle: "ट्रांसफर और सत्यापन",
    transferSubmitDesc:
      "मैनुअल ट्रांसफर पूरा करें और नीचे स्क्रीनशॉट अपलोड करें।",
    bankMethodLabel: "बैंक",
    walletLabel: "आधिकारिक वॉलेट नंबर",
    copyWalletAria: "आधिकारिक वॉलेट नंबर कॉपी करें",
    copyAccountAria: "सिटी बैंक खाता संख्या कॉपी करें",
    walletInstructionLead: "कृपया ऊपर दिए गए {method} नंबर पर",
    walletInstructionSend: "Send Money",
    walletInstructionOr: "या",
    walletInstructionCashIn: "Cash In",
    walletInstructionOf: "राशि:",
    walletInstructionTo: "भेजें।",
    bankAccountDetails: "City Bank Ltd. खाता विवरण",
    accName: "खाता नाम:",
    accNumber: "खाता संख्या:",
    bankLabel: "बैंक:",
    branchName: "शाखा:",
    routingCode: "राउटिंग कोड:",
    swiftCode: "स्विफ्ट कोड:",
    trxIdLabelBank: "बैंक संदर्भ / रसीद संख्या",
    trxIdLabelMobile: "मोबाइल ट्रांज़ैक्शन आईडी (TrxID)",
    screenshotLabel: "स्क्रीनशॉट संलग्न करें",
    clickToUpload: "अपलोड करने के लिए क्लिक करें",
    dragDrop: " या यहाँ ड्रैग करें",
    imageAttached: "छवि संलग्न हो गई",
    processedName: "PNG, JPG, JPEG (अधिकतम 5MB)",
    processedWarning:
      "नोट: सत्यापन होते ही आपका स्क्रीनशॉट हमारे सर्वर से स्वतः हटा दिया जाता है।",
    btnConfirm: "दान की पुष्टि करें",
    registeredTitle: "दान पंजीकृत हुआ",
    pendingAudit: "मैनुअल ऑडिट लंबित",
    registeredDesc:
      "धन्यवाद! आपकी संदर्भ संख्या और स्क्रीनशॉट सुरक्षित रूप से दर्ज हैं। हमारे सह-संस्थापक इसे बैंक स्टेटमेंट से सत्यापित करेंगे।",
    receiptId: "रसीद आईडी:",
    trxIdRef: "TrxID/संदर्भ:",
    methodLabel: "माध्यम:",
    targetAllocation: "लक्षित अभियान:",
    bdtAmount: "राशि (BDT):",
    btnDashboard: "पारदर्शिता डैशबोर्ड",
    btnDonateAgain: "पुनः दान करें",
    photoCaption:
      "100% सीधी खरीद • अभियान #18 प्रथम रमज़ान ज़कात राशन (सिराजगंज)",
    trustCheckpoints: "विश्वास और जाँच मानक",
    coFounderAudit: "सह-संस्थापक ऑडिट",
    coFounderAuditDesc:
      "सार्वजनिक लेजर में दर्ज होने से पहले प्रत्येक दान को सीधे बैंक विवरण से मिलाया जाता है।",
    zeroAdmin: "0% प्रशासनिक कटौती",
    zeroAdminDesc:
      "संचालन शुल्क पूरी तरह संस्थापकों द्वारा वहन किए जाते हैं। हर टका सीधे ज़मीन तक पहुँचता है।",
    manualFaqs: "मैनुअल सत्यापन प्रश्नोत्तर",
    walletCopied: "वॉलेट नंबर कॉपी हो गया!",
    accNumCopied: "खाता संख्या कॉपी हो गई!",
    errSelectAmount: "कृपया सही राशि चुनें या दर्ज करें।",
    errContactDetails: "कृपया अपनी संपर्क जानकारी पूरी भरें।",
    errValidPhone: "कृपया 11 अंकों का मान्य बांग्लादेशी मोबाइल नंबर दर्ज करें।",
    errTrxId: "कृपया ट्रांज़ैक्शन संदर्भ या आईडी दर्ज करें।",
    errScreenshot: "सत्यापन के लिए कृपया लेन-देन का स्क्रीनशॉट संलग्न करें।",
    errLargeFile: "फ़ाइल बड़ी है। कृपया 5MB से छोटी छवि चुनें।",
    errProcessFile: "छवि प्रोसेस नहीं हो सकी।",
    errConnectPortal: "सबमिशन पोर्टल से कनेक्शन नहीं हो सका।",
    errGenericSubmit: "सबमिट विफल। कृपया प्रविष्टियाँ जाँचें।",
    presetDefault: "ज़मीनी प्रभाव देखने के लिए कोई राशि चुनें या दर्ज करें।",
    presetLow:
      "৳{amount} BDT से एक ज़रूरतमंद परिवार को 1 सप्ताह का आपातकालीन राशन (चावल, दाल, तेल) मिलता है।",
    presetMedium:
      "৳{amount} BDT से कई परिवारों के लिए सर्दी के कंबल या पूरे वर्ष की किताबें मिलती हैं।",
    presetHigh:
      "৳{amount} BDT से क्षतिग्रस्त घर की मरम्मत हेतु टिन और सीमेंट खंभे खरीदे जाते हैं।",
    presetHuge:
      "৳{amount} BDT से एक पक्का कंक्रीट स्वच्छ शौचालय तैयार किया जा सकता है।",
    faqs: [
      {
        q: "दान का सत्यापन मैनुअल क्यों होता है?",
        a: "पूर्ण सटीकता बनाए रखने और महँगे गेटवे शुल्क से बचने के लिए सह-संस्थापक प्रत्येक TrxID का सीधे बैंक स्टेटमेंट से मिलान करते हैं।",
      },
      {
        q: "100% शून्य प्रशासनिक खर्च नीति क्या है?",
        a: "We Do Charity सर्वर, निकासी शुल्क, वेतन या यात्रा पर दान की राशि से कुछ नहीं काटती। 100% राशि सीधे सामग्री और राहत में जाती है।",
      },
      {
        q: "मेरा दान सार्वजनिक लेजर पर कब दिखेगा?",
        a: "जमा करने के 2-12 घंटों के भीतर हमारी टीम जाँच पूरा कर लेती है और ईमेल रसीद के साथ लाइव डैशबोर्ड अपडेट हो जाता है।",
      },
    ],
  },
  pt: {
    badgeTop: "100% Repasse Direto • 0% Taxa Admin",
    title: "Apoie o Impacto Comunitário",
    description:
      "Escolha uma campanha, conclua a transferência manualmente no seu aplicativo ou banco e informe o ID de referência. Zero deduções administrativas.",
    step: "Etapa {step} de 3",
    campaignLabel: "Selecionar Campanha Alvo",
    generalFund: "Fundo Geral de Apoio (Conforme Necessidade)",
    selectAmount: "Selecionar Valor (BDT)",
    customAmountPlaceholder: "Ou digite um valor personalizado em BDT",
    directFieldImpact: "Impacto Direto em Campo",
    btnNextContact: "Próximo: Dados de contato",
    billingTitle: "Informações de Contato",
    billingDesc:
      "Informe seus dados para enviarmos o recibo verificado por e-mail.",
    donorName: "Nome do Doador",
    namePlaceholder: "Anisur Rahman",
    emailAddr: "E-mail",
    mobileNum: "Celular",
    btnBack: "Voltar",
    btnNextPayment: "Próximo: Pagamento",
    transferSubmitTitle: "Transferir e Enviar",
    transferSubmitDesc:
      "Conclua a transferência manualmente e envie a captura de tela abaixo.",
    bankMethodLabel: "Banco",
    walletLabel: "Número da Carteira Oficial",
    copyWalletAria: "Copiar número da carteira oficial",
    copyAccountAria: "Copiar número da conta City Bank",
    walletInstructionLead: "Conclua um",
    walletInstructionSend: "envio (Send Money)",
    walletInstructionOr: "ou",
    walletInstructionCashIn: "depósito (Cash In)",
    walletInstructionOf: "de",
    walletInstructionTo: "para o número {method} acima.",
    bankAccountDetails: "Dados da Conta City Bank Ltd.",
    accName: "Titular:",
    accNumber: "Número da Conta:",
    bankLabel: "Banco:",
    branchName: "Agência:",
    routingCode: "Código de Roteamento:",
    swiftCode: "Código SWIFT:",
    trxIdLabelBank: "Referência Bancária / Número do Recibo",
    trxIdLabelMobile: "ID da Transação Móvel (TrxID)",
    screenshotLabel: "Anexar Comprovante",
    clickToUpload: "Clique para enviar",
    dragDrop: " ou arraste e solte",
    imageAttached: "Imagem Anexada",
    processedName: "PNG, JPG, JPEG (Máx. 5MB)",
    processedWarning:
      "Nota: Seu comprovante é removido automaticamente dos servidores após a verificação.",
    btnConfirm: "Confirmar Doação",
    registeredTitle: "Doação Registrada",
    pendingAudit: "Aguardando Auditoria Manual",
    registeredDesc:
      "Obrigado! Sua referência e comprovante foram registrados com segurança. Os cofundadores conferem cada operação nos extratos ao vivo.",
    receiptId: "ID do Recibo:",
    trxIdRef: "TrxID/Ref:",
    methodLabel: "Método:",
    targetAllocation: "Destinação:",
    bdtAmount: "Valor em BDT:",
    btnDashboard: "Painel de transparência",
    btnDonateAgain: "Doar Novamente",
    photoCaption:
      "Compra 100% direta • Campanha #18 Cestas Zakat Dia 1 Ramadã (Sirajganj)",
    trustCheckpoints: "Pontos de confiança",
    coFounderAudit: "Auditoria dos Cofundadores",
    coFounderAuditDesc:
      "Sua doação e comprovante são conferidos diretamente nos extratos bancários antes da publicação no livro público.",
    zeroAdmin: "0% Custos Administrativos",
    zeroAdminDesc:
      "Custos operacionais são pagos pelos fundadores. Cada Taka chega integralmente ao campo.",
    manualFaqs: "Perguntas sobre Verificação Manual",
    walletCopied: "Número da carteira copiado.",
    accNumCopied: "Número da conta copiado.",
    errSelectAmount: "Selecione ou informe um valor válido.",
    errContactDetails: "Preencha todos os dados de contato.",
    errValidPhone: "Informe um celular válido de Bangladesh com 11 dígitos.",
    errTrxId: "Informe a referência ou ID da transação.",
    errScreenshot:
      "Anexe uma captura de tela da transação para verificação.",
    errLargeFile: "Arquivo muito grande. Selecione uma imagem abaixo de 5MB.",
    errProcessFile: "Falha ao processar a imagem.",
    errConnectPortal: "Falha ao conectar com o portal de envio.",
    errGenericSubmit: "Falha no envio. Verifique os dados preenchidos.",
    presetDefault:
      "Selecione ou digite um valor para ver o impacto direto em campo.",
    presetLow:
      "৳{amount} BDT garante alimentos básicos (arroz, lentilhas, óleo) para uma família por 1 semana.",
    presetMedium:
      "৳{amount} BDT financia cobertores e casacos de inverno ou livros escolares para um ano.",
    presetHigh:
      "৳{amount} BDT adquire materiais estruturais (telhas metálicas e pilares) para reforma residencial.",
    presetHuge:
      "৳{amount} BDT cobre um banheiro sanitário completo em concreto no campo.",
    faqs: [
      {
        q: "Por que a verificação de doações é manual?",
        a: "Para garantir precisão total e evitar tarifas elevadas de gateways, os cofundadores conferem cada TrxID diretamente nos extratos antes de publicar no livro público.",
      },
      {
        q: "Como funciona a política de 0% de despesas administrativas?",
        a: "A We Do Charity não desconta servidores, saques, salários nem viagens. 100% de cada Taka compra suprimentos e mão de obra local.",
      },
      {
        q: "Quando minha contribuição aparecerá no painel público?",
        a: "Nossa equipe verifica em 2 a 12 horas. Após a aprovação, você recebe o recibo por e-mail e o valor é exibido no livro ao vivo.",
      },
    ],
  },
};

export function getDonateStrings(locale: LocaleCode = "en"): DonateStrings {
  return DONATE_STRINGS[locale] || DONATE_STRINGS.en;
}
