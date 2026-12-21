import type { LocaleCode } from "./config";

export interface ApplyFormStrings {
  tracks: string[];
  roles: string[];
  labelName: string;
  placeholderName: string;
  labelRole: string;
  labelPhone: string;
  placeholderPhone: string;
  labelEmail: string;
  placeholderEmail: string;
  labelDistrict: string;
  placeholderDistrict: string;
  labelUnion: string;
  placeholderUnion: string;
  labelTrack: string;
  labelNeedBdt: string;
  labelSummary: string;
  placeholderSummary: string;
  submitBtn: string;
  submittingBtn: string;
  errDefault: string;
  errNetwork: string;
  successTitle: string;
  successBody: string;
  submitAnother: string;
}

export interface ContactStrings {
  eyebrow: string;
  formHeading: string;
  labelName: string;
  placeholderName: string;
  labelEmail: string;
  labelSubject: string;
  placeholderSubject: string;
  labelMessage: string;
  placeholderMessage: string;
  submitBtn: string;
  submittingBtn: string;
  errDefault: string;
  errNetwork: string;
  successTitle: string;
  successBody: string;
  sendAnother: string;
  coordsHeading: string;
  execEmail: string;
  verifyLine: string;
  centralHub: string;
  addressText: string;
  nominateTitle: string;
  nominateBody: string;
  nominateLink: string;
  mapTitle: string;
  heroImgAlt: string;
}

export const APPLY_FORM_STRINGS: Record<LocaleCode, ApplyFormStrings> = {
  en: {
    tracks: [
      "Safe Housing & Roof Repair",
      "Sanitary Latrine & Safe Water",
      "Student Enrollment & Academic Grant",
      "Madrasa Classroom & Library Micro-Grant",
      "Seasonal Food / Winter Mutual Aid",
    ],
    roles: [
      "Community Referrer",
      "Beneficiary Family",
      "Madrasa / School",
      "Alumni / Batch Group",
    ],
    labelName: "Your Name",
    placeholderName: "Md. Mahmudul Hasan",
    labelRole: "Submitting As",
    labelPhone: "Mobile Number (Bangladesh)",
    placeholderPhone: "017XXXXXXXX",
    labelEmail: "Email (Optional)",
    placeholderEmail: "referrer@example.com",
    labelDistrict: "District",
    placeholderDistrict: "Sirajganj / Moulvibazar / Kushtia",
    labelUnion: "Village & Union",
    placeholderUnion: "Olidah Village, Ramkrishnapur Union",
    labelTrack: "Micro-Grant Track",
    labelNeedBdt: "Estimated Material Cost (BDT)",
    labelSummary: "Household or Institution Situation (No sensitive IDs needed yet)",
    placeholderSummary:
      "Describe roof condition, latrine need, university admission deadline, or study hall requirement...",
    submitBtn: "Submit Community Aid Referral",
    submittingBtn: "Submitting Referral...",
    errDefault:
      "Please complete all required fields with at least 20 characters describing the need.",
    errNetwork:
      "Network error submitting referral. Please email ilias@wedocharity.com directly.",
    successTitle: "Nomination logged ({refId})",
    successBody:
      "Our regional coordinator for {district} will review eligibility and conduct a discreet local check before scheduling funds.",
    submitAnother: "Submit Another Referral",
  },
  bn: {
    tracks: [
      "নিরাপদ আবাসন ও টিনের চাল মেরামত",
      "পাকা স্যানিটারি ল্যাট্রিন ও নিরাপদ পানি",
      "শিক্ষার্থী ভর্তি ও একাডেমিক অনুদান",
      "মাদ্রাসা শ্রেণিকক্ষ ও লাইব্রেরি মাইক্রো-গ্র্যান্ট",
      "মৌসুমি খাদ্য ও শীতকালীন সহায়তা",
    ],
    roles: [
      "স্থানীয় রেফারার",
      "উপকারভোগী পরিবার",
      "মাদ্রাসা / বিদ্যালয়",
      "অ্যালামনাই / ব্যাচ গ্রুপ",
    ],
    labelName: "আপনার নাম",
    placeholderName: "মোঃ মাহমুদুল হাসান",
    labelRole: "আবেদনকারীর পরিচয়",
    labelPhone: "মোবাইল নম্বর (বাংলাদেশ)",
    placeholderPhone: "017XXXXXXXX",
    labelEmail: "ইমেইল (ঐচ্ছিক)",
    placeholderEmail: "referrer@example.com",
    labelDistrict: "জেলা",
    placeholderDistrict: "সিরাজগঞ্জ / মৌলভীবাজার / কুষ্টিয়া",
    labelUnion: "গ্রাম ও ইউনিয়ন",
    placeholderUnion: "ওলিডাহ গ্রাম, রামকৃষ্ণপুর ইউনিয়ন",
    labelTrack: "মাইক্রো-গ্র্যান্ট খাত",
    labelNeedBdt: "আনুমানিক উপকরণ ব্যয় (টাকা)",
    labelSummary: "পরিবার বা প্রতিষ্ঠানের অবস্থা (এখনই সংবেদনশীল আইডি দেওয়ার প্রয়োজন নেই)",
    placeholderSummary:
      "ঘরের চাল, টয়লেটের প্রয়োজন, বিশ্ববিদ্যালয় ভর্তির শেষ সময় বা শ্রেণিকক্ষের চাহিদা লিখুন...",
    submitBtn: "সহায়তার মনোনয়ন জমা দিন",
    submittingBtn: "মনোনয়ন জমা হচ্ছে...",
    errDefault:
      "অনুগ্রহ করে সকল প্রয়োজনীয় ঘর পূরণ করুন এবং প্রয়োজনের বিবরণ কমপক্ষে ২০ অক্ষরে লিখুন।",
    errNetwork:
      "নেটওয়ার্ক ত্রুটি। অনুগ্রহ করে সরাসরি ilias@wedocharity.com ঠিকানায় ইমেইল করুন।",
    successTitle: "মনোনয়ন নথিভুক্ত হয়েছে ({refId})",
    successBody:
      "{district} জেলার আমাদের আঞ্চলিক সমন্বয়কারী যোগ্যতা যাচাই করবেন এবং তহবিল নির্ধারণের আগে গোপনীয়তার সাথে স্থানীয় পরিদর্শন করবেন।",
    submitAnother: "আরেকটি মনোনয়ন জমা দিন",
  },
  ar: {
    tracks: [
      "المأوى الآمن وإصلاح الأسقف",
      "مرحاض صحي ومياه آمنة",
      "منحة القبول الجامعي والدراسة",
      "منحة صغيرة للفصول والمكتبات الدينية",
      "الغذاء الموسمي وإغاثة الشتاء",
    ],
    roles: [
      "مُرشّح مجتمعي",
      "الأسرة المستفيدة",
      "مدرسة / مؤسسة تعليمية",
      "دفعة خريجين / مجموعة زملاء",
    ],
    labelName: "اسمك الكامل",
    placeholderName: "محمد محمود الحسن",
    labelRole: "صفة التقديم",
    labelPhone: "رقم الهاتف (بنغلاديش)",
    placeholderPhone: "017XXXXXXXX",
    labelEmail: "البريد الإلكتروني (اختياري)",
    placeholderEmail: "referrer@example.com",
    labelDistrict: "المنطقة / الإقليم",
    placeholderDistrict: "سراج غانج / مولفيبازار / كوشتيا",
    labelUnion: "القرية والاتحاد المحلي",
    placeholderUnion: "قرية أوليداه، اتحاد رامكريشنابور",
    labelTrack: "مسار المنحة الصغيرة",
    labelNeedBdt: "التكلفة التقديرية للمواد (تاكا)",
    labelSummary: "وضع الأسرة أو المؤسسة (لا حاجة لأرقام هوية حساسة حالياً)",
    placeholderSummary:
      "صف حالة السقف أو الحاجة لمرحاض صحي أو موعد تسجيل الجامعة أو احتياجات القاعة الدراسية...",
    submitBtn: "إرسال ترشيح المساعدة المجتمعية",
    submittingBtn: "جاري إرسال الترشيح...",
    errDefault:
      "يرجى تعبئة جميع الحقول المطلوبة مع وصف لا يقل عن 20 حرفاً.",
    errNetwork:
      "خطأ في الشبكة. يرجى مراسلتنا مباشرة على ilias@wedocharity.com.",
    successTitle: "تم تسجيل الترشيح ({refId})",
    successBody:
      "سيراجع منسقنا الإقليمي في {district} الأهلية ويجري تحققاً محلياً يحفظ الكرامة قبل جدولة التمويل.",
    submitAnother: "تقديم ترشيح آخر",
  },
  es: {
    tracks: [
      "Vivienda Segura y Reparación de Techos",
      "Letrina Sanitaria y Agua Segura",
      "Beca de Matrícula y Estudios",
      "Microsubvención Escolar y Biblioteca",
      "Ayuda Alimentaria Estacional / Invierno",
    ],
    roles: [
      "Referente Comunitario",
      "Familia Beneficiaria",
      "Madrasa / Escuela",
      "Grupo de Exalumnos",
    ],
    labelName: "Su Nombre",
    placeholderName: "Md. Mahmudul Hasan",
    labelRole: "Envía Como",
    labelPhone: "Número Móvil (Bangladesh)",
    placeholderPhone: "017XXXXXXXX",
    labelEmail: "Correo (Opcional)",
    placeholderEmail: "referente@example.com",
    labelDistrict: "Distrito",
    placeholderDistrict: "Sirajganj / Moulvibazar / Kushtia",
    labelUnion: "Aldea y Unión",
    placeholderUnion: "Aldea Olidah, Unión Ramkrishnapur",
    labelTrack: "Línea de Microsubvención",
    labelNeedBdt: "Costo Estimado de Materiales (BDT)",
    labelSummary: "Situación del Hogar o Escuela (No incluya documentos sensibles)",
    placeholderSummary:
      "Describa el estado del techo, necesidad sanitaria, fecha límite universitaria o aula...",
    submitBtn: "Enviar Referencia Comunitaria",
    submittingBtn: "Enviando referencia...",
    errDefault:
      "Complete los campos obligatorios con al menos 20 caracteres describiendo la necesidad.",
    errNetwork:
      "Error de red. Escriba directamente a ilias@wedocharity.com.",
    successTitle: "Nominación registrada ({refId})",
    successBody:
      "Nuestro coordinador regional en {district} revisará la elegibilidad y realizará una verificación local discreta.",
    submitAnother: "Enviar Otra Referencia",
  },
  fr: {
    tracks: [
      "Habitat Sûr & Réparation de Toiture",
      "Latrine Sanitaire & Eau Potable",
      "Bourse d'Inscription Universitaire",
      "Micro-Subvention Classe & Bibliothèque",
      "Aide Alimentaire / Hiver",
    ],
    roles: [
      "Référent Communautaire",
      "Famille Bénéficiaire",
      "Madrasa / École",
      "Groupe d'Anciens Élèves",
    ],
    labelName: "Votre Nom",
    placeholderName: "Md. Mahmudul Hasan",
    labelRole: "Statut du Déclarant",
    labelPhone: "Téléphone Mobile (Bangladesh)",
    placeholderPhone: "017XXXXXXXX",
    labelEmail: "E-mail (Optionnel)",
    placeholderEmail: "referent@example.com",
    labelDistrict: "District",
    placeholderDistrict: "Sirajganj / Moulvibazar / Kushtia",
    labelUnion: "Village & Union",
    placeholderUnion: "Village Olidah, Union Ramkrishnapur",
    labelTrack: "Volet de Micro-Subvention",
    labelNeedBdt: "Coût Estimé des Matériaux (BDT)",
    labelSummary: "Situation du Foyer ou de l'École (Sans pièces sensibles)",
    placeholderSummary:
      "Décrivez l'état du toit, le besoin sanitaire, l'échéance universitaire ou la salle d'étude...",
    submitBtn: "Soumettre le Signalement",
    submittingBtn: "Envoi en cours...",
    errDefault:
      "Veuillez remplir les champs requis avec au moins 20 caractères décrivant le besoin.",
    errNetwork:
      "Erreur réseau. Écrivez directement à ilias@wedocharity.com.",
    successTitle: "Nomination enregistrée ({refId})",
    successBody:
      "Notre coordinateur régional pour {district} vérifiera l'éligibilité en toute discrétion avant l'allocation.",
    submitAnother: "Soumettre une Autre Demande",
  },
  zh: {
    tracks: [
      "安全住房与屋顶修缮",
      "卫生厕所与安全饮水",
      "高校入学与学业资助",
      "经学院教室与图书微资助",
      "季节性粮食与冬季互助",
    ],
    roles: [
      "社区推荐人",
      "受助家庭",
      "经学院 / 学校",
      "校友 / 同届团体",
    ],
    labelName: "您的姓名",
    placeholderName: "Md. Mahmudul Hasan",
    labelRole: "提交身份",
    labelPhone: "手机号码（孟加拉国）",
    placeholderPhone: "017XXXXXXXX",
    labelEmail: "电子邮箱（选填）",
    placeholderEmail: "referrer@example.com",
    labelDistrict: "所在地区",
    placeholderDistrict: "锡拉杰甘杰 / 莫尔维巴扎尔 / 库什蒂亚",
    labelUnion: "村庄与行政区",
    placeholderUnion: "Olidah 村，Ramkrishnapur 区",
    labelTrack: "微资助类别",
    labelNeedBdt: "预估材料成本（BDT）",
    labelSummary: "家庭或学校情况说明（暂无需敏感证件号）",
    placeholderSummary:
      "请简述屋顶状况、卫生设施需求、高校注册截止日期或教室照明图书需求...",
    submitBtn: "提交社区互助提名",
    submittingBtn: "正在提交...",
    errDefault: "请填写所有必填项，并至少使用 20 个字符描述实际需求。",
    errNetwork: "网络错误，请直接致信 ilias@wedocharity.com。",
    successTitle: "提名已记录 ({refId})",
    successBody:
      "{district} 地区协调员将核实资格，并在拨款前进行尊重隐私的本地走访。",
    submitAnother: "继续提交其他提名",
  },
  hi: {
    tracks: [
      "सुरक्षित आवास एवं छत मरम्मत",
      "स्वच्छ शौचालय एवं सुरक्षित जल",
      "विश्वविद्यालय प्रवेश एवं शैक्षणिक अनुदान",
      "मदरसा कक्षा एवं पुस्तकालय माइक्रो-ग्रांट",
      "मौसमी भोजन / शीतकालीन सहायता",
    ],
    roles: [
      "सामुदायिक रेफ़रर",
      "लाभार्थी परिवार",
      "मदरसा / विद्यालय",
      "पूर्व छात्र / बैच समूह",
    ],
    labelName: "आपका नाम",
    placeholderName: "मो. महमूदुल हसन",
    labelRole: "आवेदक की भूमिका",
    labelPhone: "मोबाइल नंबर (बांग्लादेश)",
    placeholderPhone: "017XXXXXXXX",
    labelEmail: "ईमेल (वैकल्पिक)",
    placeholderEmail: "referrer@example.com",
    labelDistrict: "ज़िला",
    placeholderDistrict: "सिराजगंज / मौलवीबाज़ार / कुष्टिया",
    labelUnion: "गाँव एवं यूनियन",
    placeholderUnion: "ओलीदाह गाँव, रामकृष्णपुर यूनियन",
    labelTrack: "माइक्रो-ग्रांट श्रेणी",
    labelNeedBdt: "अनुमानित सामग्री लागत (BDT)",
    labelSummary: "परिवार या संस्थान की स्थिति (अभी संवेदनशील आईडी आवश्यक नहीं)",
    placeholderSummary:
      "छत की स्थिति, शौचालय आवश्यकता, विश्वविद्यालय प्रवेश समय-सीमा या कक्षा ज़रूरत लिखें...",
    submitBtn: "सामुदायिक सहायता नामांकन भेजें",
    submittingBtn: "नामांकन भेजा जा रहा है...",
    errDefault:
      "कृपया सभी आवश्यक फ़ील्ड भरें और कम से कम 20 अक्षरों में आवश्यकता का विवरण लिखें।",
    errNetwork:
      "नेटवर्क त्रुटि। कृपया सीधे ilias@wedocharity.com पर ईमेल करें।",
    successTitle: "नामांकन दर्ज हुआ ({refId})",
    successBody:
      "{district} के हमारे क्षेत्रीय समन्वयक पात्रता की जाँच करेंगे और निधि से पहले स्थानीय सत्यापन करेंगे।",
    submitAnother: "एक और नामांकन भेजें",
  },
  pt: {
    tracks: [
      "Habitação Segura e Reparo de Telhados",
      "Latrina Sanitária e Água Segura",
      "Bolsa de Matrícula e Estudos",
      "Microsubvenção Escolar e Biblioteca",
      "Auxílio Alimentar / Inverno",
    ],
    roles: [
      "Indicador Comunitário",
      "Família Beneficiária",
      "Madrasa / Escola",
      "Grupo de Ex-alunos",
    ],
    labelName: "Seu Nome",
    placeholderName: "Md. Mahmudul Hasan",
    labelRole: "Enviando Como",
    labelPhone: "Celular (Bangladesh)",
    placeholderPhone: "017XXXXXXXX",
    labelEmail: "E-mail (Opcional)",
    placeholderEmail: "indicador@example.com",
    labelDistrict: "Distrito",
    placeholderDistrict: "Sirajganj / Moulvibazar / Kushtia",
    labelUnion: "Aldeia e União",
    placeholderUnion: "Aldeia Olidah, União Ramkrishnapur",
    labelTrack: "Linha de Microsubvenção",
    labelNeedBdt: "Custo Estimado de Materiais (BDT)",
    labelSummary: "Situação Familiar ou Escolar (Sem dados sensíveis agora)",
    placeholderSummary:
      "Descreva telhado, necessidade sanitária, prazo universitário ou sala de aula...",
    submitBtn: "Enviar Indicação Comunitária",
    submittingBtn: "Enviando indicação...",
    errDefault:
      "Preencha todos os campos obrigatórios com pelo menos 20 caracteres descrevendo a necessidade.",
    errNetwork:
      "Erro de rede. Escreva diretamente para ilias@wedocharity.com.",
    successTitle: "Indicação registrada ({refId})",
    successBody:
      "Nosso coordenador regional em {district} avaliará a elegibilidade e fará verificação local discreta.",
    submitAnother: "Enviar Outra Indicação",
  },
};

export const CONTACT_STRINGS: Record<LocaleCode, ContactStrings> = {
  en: {
    eyebrow: "Direct Co-Founder Desk • Mirpur, Dhaka",
    formHeading: "Send a verified inquiry",
    labelName: "Full Name",
    placeholderName: "Anisur Rahman",
    labelEmail: "Email Address",
    labelSubject: "Subject",
    placeholderSubject: "Audit question, Zakat inquiry, or alumni collaboration",
    labelMessage: "Message",
    placeholderMessage:
      "Share full context so our regional or operations lead can assist promptly...",
    submitBtn: "Send to Co-Founder Desk",
    submittingBtn: "Submitting Inquiry...",
    errDefault:
      "Unable to submit message. Please verify your email and message length.",
    errNetwork:
      "Network error reaching the foundation desk. You can also email ilias@wedocharity.com directly.",
    successTitle: "Inquiry logged ({referenceId})",
    successBody:
      "Your message has been routed to the co-founder desk at ilias@wedocharity.com. Expect a direct response within 24 hours.",
    sendAnother: "Send Another Message",
    coordsHeading: "Operations Coordinates",
    execEmail: "Executive Email",
    verifyLine: "Verification Line",
    centralHub: "Central Hub",
    addressText: "West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh",
    nominateTitle: "Need to nominate a family for aid?",
    nominateBody:
      "For rural housing repairs, sanitary latrines, or emergency university enrollment bridges, use our structured community referral form.",
    nominateLink: "Open Aid Nomination Form",
    mapTitle: "We Do Charity Mirpur Dhaka Operations Map",
    heroImgAlt: "We Do Charity field coordinators across Bangladesh",
  },
  bn: {
    eyebrow: "সরাসরি সহ-প্রতিষ্ঠাতা ডেস্ক • মিরপুর, ঢাকা",
    formHeading: "যাচাইকৃত বার্তা পাঠান",
    labelName: "পূর্ণ নাম",
    placeholderName: "আনিসুর রহমান",
    labelEmail: "ইমেইল ঠিকানা",
    labelSubject: "বিষয়",
    placeholderSubject: "অডিট প্রশ্ন, যাকাত জিজ্ঞাসা বা ব্যাচ সহযোগিতা",
    labelMessage: "বার্তা",
    placeholderMessage:
      "বিস্তারিত তথ্য লিখুন যাতে আমাদের আঞ্চলিক বা অপারেশন টিম দ্রুত সহায়তা করতে পারে...",
    submitBtn: "সহ-প্রতিষ্ঠাতা ডেস্কে পাঠান",
    submittingBtn: "বার্তা পাঠানো হচ্ছে...",
    errDefault:
      "বার্তা পাঠানো যায়নি। অনুগ্রহ করে ইমেইল ও বার্তার দৈর্ঘ্য যাচাই করুন।",
    errNetwork:
      "নেটওয়ার্ক ত্রুটি। সরাসরি ilias@wedocharity.com ঠিকানায় ইমেইল করতে পারেন।",
    successTitle: "বার্তা নথিভুক্ত হয়েছে ({referenceId})",
    successBody:
      "আপনার বার্তা সরাসরি ilias@wedocharity.com ডেস্কে পাঠানো হয়েছে। ২৪ ঘণ্টার মধ্যে উত্তর পাবেন।",
    sendAnother: "আরেকটি বার্তা পাঠান",
    coordsHeading: "কার্যালয়ের ঠিকানা ও যোগাযোগ",
    execEmail: "অফিসিয়াল ইমেইল",
    verifyLine: "যাচাইকরণ নম্বর",
    centralHub: "কেন্দ্রীয় কার্যালয়",
    addressText: "পশ্চিম শেওড়াপাড়া, মিরপুর ২৭১, ঢাকা ১২১৬, বাংলাদেশ",
    nominateTitle: "কোনো পরিবারকে সাহায্যের জন্য মনোনীত করতে চান?",
    nominateBody:
      "গ্রামীণ ঘর মেরামত, স্যানিটারি টয়লেট বা জরুরি বিশ্ববিদ্যালয় ভর্তির জন্য আমাদের মনোনয়ন ফর্ম ব্যবহার করুন।",
    nominateLink: "সহায়তার মনোনয়ন ফর্ম খুলুন",
    mapTitle: "উই ডু চ্যারিটি মিরপুর ঢাকা কার্যালয় মানচিত্র",
    heroImgAlt: "বাংলাদেশের বিভিন্ন জেলায় উই ডু চ্যারিটির মাঠ সমন্বয়কারীরা",
  },
  ar: {
    eyebrow: "مكتب المؤسسين المباشر • ميربور، دكا",
    formHeading: "أرسل استفساراً موثقاً",
    labelName: "الاسم الكامل",
    placeholderName: "أنيس الرحمن",
    labelEmail: "البريد الإلكتروني",
    labelSubject: "الموضوع",
    placeholderSubject: "سؤال تدقيق أو زكاة أو شراكة مجتمعية",
    labelMessage: "الرسالة",
    placeholderMessage: "شارك التفاصيل الكاملة ليتمكن فريق العمليات من مساعدتك سريعاً...",
    submitBtn: "إرسال إلى مكتب المؤسسين",
    submittingBtn: "جاري إرسال الاستفسار...",
    errDefault: "تعذر إرسال الرسالة. يرجى التحقق من البريد الإلكتروني وطول الرسالة.",
    errNetwork: "خطأ في الشبكة. يمكنك مراسلتنا مباشرة على ilias@wedocharity.com.",
    successTitle: "تم تسجيل الاستفسار ({referenceId})",
    successBody:
      "تم توجيه رسالتك مباشرة إلى مكتب المؤسسين على ilias@wedocharity.com. توقع رداً خلال 24 ساعة.",
    sendAnother: "إرسال رسالة أخرى",
    coordsHeading: "بيانات المقر والتواصل",
    execEmail: "البريد التنفيذي",
    verifyLine: "خط التحقق",
    centralHub: "المقر المركزي",
    addressText: "ويست شيورابارا، ميربور 271، دكا 1216، بنغلاديش",
    nominateTitle: "هل ترغب في ترشيح أسرة للمساعدة؟",
    nominateBody:
      "لإصلاح المنازل الريفية أو المراحيض الصحية أو منح التسجيل الجامعي العاجلة، استخدم نموذج الترشيح المجتمعي.",
    nominateLink: "افتح نموذج ترشيح المساعدة",
    mapTitle: "خريطة مقر We Do Charity في ميربور دكا",
    heroImgAlt: "منسقو We Do Charity الميدانيون في بنغلاديش",
  },
  es: {
    eyebrow: "Mesa Directa de Cofundadores • Mirpur, Daca",
    formHeading: "Enviar una consulta verificada",
    labelName: "Nombre Completo",
    placeholderName: "Anisur Rahman",
    labelEmail: "Correo Electrónico",
    labelSubject: "Asunto",
    placeholderSubject: "Auditoría, Zakat o colaboración de exalumnos",
    labelMessage: "Mensaje",
    placeholderMessage:
      "Comparta el contexto completo para que nuestro equipo le responda pronto...",
    submitBtn: "Enviar a los Cofundadores",
    submittingBtn: "Enviando consulta...",
    errDefault:
      "No se pudo enviar el mensaje. Verifique su correo y la longitud del texto.",
    errNetwork:
      "Error de red. También puede escribir a ilias@wedocharity.com.",
    successTitle: "Consulta registrada ({referenceId})",
    successBody:
      "Su mensaje llegó a ilias@wedocharity.com. Espere una respuesta directa en menos de 24 horas.",
    sendAnother: "Enviar Otro Mensaje",
    coordsHeading: "Coordenadas de Operación",
    execEmail: "Correo Ejecutivo",
    verifyLine: "Línea de Verificación",
    centralHub: "Sede Central",
    addressText: "West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh",
    nominateTitle: "¿Necesita nominar a una familia?",
    nominateBody:
      "Para reparación de viviendas rurales, letrinas o becas universitarias urgentes, use nuestro formulario comunitario.",
    nominateLink: "Abrir Formulario de Nominación",
    mapTitle: "Mapa de Operaciones We Do Charity en Mirpur Daca",
    heroImgAlt: "Coordinadores de campo de We Do Charity en Bangladesh",
  },
  fr: {
    eyebrow: "Bureau Direct des Cofondateurs • Mirpur, Dacca",
    formHeading: "Envoyer une demande vérifiée",
    labelName: "Nom Complet",
    placeholderName: "Anisur Rahman",
    labelEmail: "Adresse E-mail",
    labelSubject: "Objet",
    placeholderSubject: "Audit, Zakat ou partenariat d'anciens élèves",
    labelMessage: "Message",
    placeholderMessage:
      "Précisez le contexte afin que notre équipe puisse répondre rapidement...",
    submitBtn: "Envoyer aux Cofondateurs",
    submittingBtn: "Envoi en cours...",
    errDefault:
      "Impossible d'envoyer le message. Vérifiez votre e-mail et sa longueur.",
    errNetwork:
      "Erreur réseau. Vous pouvez aussi écrire à ilias@wedocharity.com.",
    successTitle: "Demande enregistrée ({referenceId})",
    successBody:
      "Votre message a été transmis à ilias@wedocharity.com. Réponse directe sous 24 heures.",
    sendAnother: "Envoyer un Autre Message",
    coordsHeading: "Coordonnées Opérationnelles",
    execEmail: "E-mail Exécutif",
    verifyLine: "Ligne de Vérification",
    centralHub: "Siège Central",
    addressText: "West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh",
    nominateTitle: "Besoin de signaler une famille ?",
    nominateBody:
      "Pour réparation d'habitat, latrines sanitaires ou inscriptions universitaires urgentes, utilisez le formulaire dédié.",
    nominateLink: "Ouvrir le Formulaire de Signalement",
    mapTitle: "Carte du Siège We Do Charity à Mirpur Dacca",
    heroImgAlt: "Coordinateurs de terrain We Do Charity au Bangladesh",
  },
  zh: {
    eyebrow: "联合创始人直通联络处 • 达卡米尔布尔",
    formHeading: "发送核实咨询",
    labelName: "姓名",
    placeholderName: "Anisur Rahman",
    labelEmail: "电子邮箱",
    labelSubject: "主题",
    placeholderSubject: "审计核查、天课咨询或校友合作",
    labelMessage: "留言内容",
    placeholderMessage: "请提供完整背景信息，以便地区或运营负责人及时答复...",
    submitBtn: "发送至联合创始人",
    submittingBtn: "正在提交...",
    errDefault: "无法提交消息，请检查邮箱与留言长度。",
    errNetwork: "网络错误，您也可直接发送邮件至 ilias@wedocharity.com。",
    successTitle: "咨询已登记 ({referenceId})",
    successBody:
      "您的消息已发送至 ilias@wedocharity.com，我们将在 24 小时内直接回复。",
    sendAnother: "发送新消息",
    coordsHeading: "运营地址与联系方式",
    execEmail: "管理邮箱",
    verifyLine: "核验专线",
    centralHub: "中央协调处",
    addressText: "West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh",
    nominateTitle: "需要提名困难家庭接受援助？",
    nominateBody:
      "针对农村房屋修缮、卫生厕所或高校紧急入学资助，请使用社区提名表单。",
    nominateLink: "打开援助提名表",
    mapTitle: "We Do Charity 达卡米尔布尔总部地图",
    heroImgAlt: "We Do Charity 孟加拉国一线协调团队",
  },
  hi: {
    eyebrow: "प्रत्यक्ष सह-संस्थापक डेस्क • मिरपुर, ढाका",
    formHeading: "सत्यापित संदेश भेजें",
    labelName: "पूरा नाम",
    placeholderName: "अनीसुर रहमान",
    labelEmail: "ईमेल पता",
    labelSubject: "विषय",
    placeholderSubject: "ऑडिट प्रश्न, ज़कात जानकारी या पूर्व छात्र सहयोग",
    labelMessage: "संदेश",
    placeholderMessage:
      "पूरा विवरण लिखें ताकि हमारी क्षेत्रीय या संचालन टीम शीघ्र सहायता कर सके...",
    submitBtn: "सह-संस्थापक डेस्क को भेजें",
    submittingBtn: "संदेश भेजा जा रहा है...",
    errDefault: "संदेश नहीं भेजा जा सका। कृपया ईमेल और संदेश की लंबाई जाँचें।",
    errNetwork: "नेटवर्क त्रुटि। आप सीधे ilias@wedocharity.com पर ईमेल कर सकते हैं।",
    successTitle: "संदेश दर्ज हुआ ({referenceId})",
    successBody:
      "आपका संदेश ilias@wedocharity.com पर भेज दिया गया है। 24 घंटे के भीतर प्रत्यक्ष उत्तर मिलेगा।",
    sendAnother: "दूसरा संदेश भेजें",
    coordsHeading: "संचालन केंद्र एवं संपर्क",
    execEmail: "आधिकारिक ईमेल",
    verifyLine: "सत्यापन फ़ोन",
    centralHub: "केंद्रीय कार्यालय",
    addressText: "वेस्ट शेवड़ापाड़ा, मिरपुर 271, ढाका 1216, बांग्लादेश",
    nominateTitle: "किसी परिवार को सहायता के लिए नामित करना है?",
    nominateBody:
      "ग्रामीण आवास मरम्मत, शौचालय निर्माण या विश्वविद्यालय प्रवेश सहायता के लिए हमारा नामांकन फ़ॉर्म भरें।",
    nominateLink: "नामांकन फ़ॉर्म खोलें",
    mapTitle: "We Do Charity मिरपुर ढाका मुख्यालय मानचित्र",
    heroImgAlt: "बांग्लादेश में We Do Charity के क्षेत्रीय समन्वयक",
  },
  pt: {
    eyebrow: "Mesa Direta dos Cofundadores • Mirpur, Daca",
    formHeading: "Enviar consulta verificada",
    labelName: "Nome Completo",
    placeholderName: "Anisur Rahman",
    labelEmail: "E-mail",
    labelSubject: "Assunto",
    placeholderSubject: "Auditoria, Zakat ou parceria de ex-alunos",
    labelMessage: "Mensagem",
    placeholderMessage:
      "Compartilhe o contexto completo para retorno rápido da nossa equipe...",
    submitBtn: "Enviar aos Cofundadores",
    submittingBtn: "Enviando consulta...",
    errDefault:
      "Não foi possível enviar a mensagem. Verifique e-mail e tamanho do texto.",
    errNetwork:
      "Erro de rede. Você também pode escrever para ilias@wedocharity.com.",
    successTitle: "Consulta registrada ({referenceId})",
    successBody:
      "Sua mensagem foi enviada para ilias@wedocharity.com. Resposta direta em até 24 horas.",
    sendAnother: "Enviar Outra Mensagem",
    coordsHeading: "Coordenadas de Operação",
    execEmail: "E-mail Executivo",
    verifyLine: "Linha de Verificação",
    centralHub: "Sede Central",
    addressText: "West Shewrapara, Mirpur 271, Dhaka 1216, Bangladesh",
    nominateTitle: "Precisa indicar uma família?",
    nominateBody:
      "Para reforma residencial rural, latrinas sanitárias ou matrículas universitárias urgentes, use o formulário comunitário.",
    nominateLink: "Abrir Formulário de Indicação",
    mapTitle: "Mapa da Sede We Do Charity em Mirpur Daca",
    heroImgAlt: "Coordenadores de campo da We Do Charity em Bangladesh",
  },
};

export function getApplyFormStrings(locale: LocaleCode = "en"): ApplyFormStrings {
  return APPLY_FORM_STRINGS[locale] || APPLY_FORM_STRINGS.en;
}

export function getContactStrings(locale: LocaleCode = "en"): ContactStrings {
  return CONTACT_STRINGS[locale] || CONTACT_STRINGS.en;
}
