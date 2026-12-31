import type { StudioTranslations } from '../../types/studio';

export const hi: StudioTranslations = {
  nav: {
    home: 'होम',
    categories: 'श्रेणियाँ',
    apps: 'ऐप्स',
    updates: 'अपडेट्स',
    feedback: 'फीडबैक',
    contact: 'संपर्क',
    language: 'भाषा',
    menu: 'मेनू',
    close: 'बंद करें',
  },
  hero: {
    headline: 'छोटे विचार। सार्थक समाधान।',
    headlineAccent: 'एक बेहतर कल।',
    subheadline:
      'NS labz.in ऐसे उपयोगी डिजिटल ऐप बनाता है जो रोज़मर्रा के काम को सरल बनाते हैं, कार्यशालाओं और कक्षाओं की मदद करते हैं, और सभी भाषाओं व उपकरणों पर भरोसेमंद रहते हैं।',
    exploreApps: 'ऐप्स देखें',
    browseCategories: 'श्रेणियाँ देखें',
    previousSlide: 'पिछली स्लाइड',
    nextSlide: 'अगली स्लाइड',
    pauseAuto: 'स्लाइडशो रोकें',
    playAuto: 'स्लाइडशो चलाएं',
    slideLabel: 'स्लाइड',
    slideAlts: {
      'everyday-utility': 'पीतल के लैंप और लैपटॉप के साथ आधुनिक स्टूडियो डेस्क — दैनिक डिजिटल टूल्स',
      'kids-learning': 'लड़कियाँ और छोटा बच्चा रंगीन लकड़ी के ब्लॉकों से सीख रहे हैं',
      'room-planner': 'आधुनिक लकड़ी का लिविंग रूम इंटीरियर — 3D रूम प्लानर',
      'woodcut-cnc': 'वुडवर्किंग CNC और प्लाईवुड वर्कशॉप — WoodCut Pro',
      'smart-systems': 'आधुनिक इलेक्ट्रॉनिक्स और स्मार्ट टेक ग्रिड — स्मार्ट सिस्टम',
    },
  },
  categories: {
    eyebrow: 'श्रेणियाँ',
    title: 'क्षेत्र के अनुसार समाधान खोजें',
    description: 'संबंधित ऐप और आने वाले रिलीज़ देखने के लिए कोई भी श्रेणी चुनें।',
    viewApps: 'ऐप्स देखें',
    toolSingular: 'टूल',
    toolPlural: 'टूल्स',
    items: {
      'kids-learning': {
        name: 'बच्चों की शिक्षा',
        desc: 'छोटे बच्चों के लिए आकार, रंग और रोचक गणित के इंटरैक्टिव ऐप।',
      },
      'everyday-utility': {
        name: 'दैनिक उपयोगिता',
        desc: 'पारिवारिक लर्निंग किट, घरेलू चेकलिस्ट और दैनिक सहायक टूल्स।',
      },
      'room-planner': {
        name: '3D रूम प्लानर',
        desc: 'इंटरैक्टिव फ़्लोर प्लानिंग, फ़र्नीचर लेआउट और मॉड्यूलर स्पेस डिज़ाइन।',
      },
      'woodcut-cnc': {
        name: 'WoodCut Pro और CNC',
        desc: 'शीट कटिंग ऑप्टिमाइज़र, अपव्यय कम करने वाले टूल्स और वर्कशॉप कैलकुलेटर।',
      },
      'smart-systems': {
        name: 'स्मार्ट सिस्टम',
        desc: 'सटीक कैलकुलेटर, इलेक्ट्रॉनिक्स सहायक और मॉड्यूलर डिजिटल टूल्स।',
      },
    },
  },
  apps: {
    eyebrow: 'एप्लिकेशन',
    title: 'स्टूडियो ऐप्स और टूल्स',
    description: 'उपलब्ध टूल्स, बीटा रिलीज़ और आने वाले प्रोजेक्ट देखें।',
    searchPlaceholder: 'ऐप्स खोजें...',
    allCategories: 'सभी श्रेणियाँ',
    allStatuses: 'सभी स्थितियाँ',
    openApp: 'ऐप खोलें',
    giveFeedback: 'फीडबैक दें',
    noResults: 'आपकी खोज से मेल खाने वाला कोई ऐप नहीं मिला।',
    clearFilters: 'फ़िल्टर हटाएं',
    statuses: {
      live: 'लाइव',
      beta: 'बीटा',
      in_development: 'विकास में',
      planned: 'योजनाबद्ध',
    },
    catalog: {
      'woodcut-pro-cnc': {
        name: 'WoodCut Pro और CNC',
        description:
          'प्लाईवुड और लकड़ी कटिंग लेआउट को अनुकूलित करें, शीट अपव्यय कम करें और आधुनिक वर्कशॉप के लिए CNC कट्स की योजना बनाएं।',
      },
      'room-planner-3d': {
        name: '3D रूम प्लानर',
        description:
          'सुरक्षित दूरी और व्यावहारिक माप के साथ लिविंग रूम, रसोई और मॉड्यूलर फ़र्नीचर लेआउट की योजना व दृश्य बनाएं।',
      },
      'kids-math-shapes': {
        name: 'किड्स मैथ और शेप्स',
        description:
          'छोटे बच्चों के लिए इंटरैक्टिव आकार, रंग मिलान, गिनती की पहेलियाँ और शांत डिजिटल अभ्यास।',
      },
      'early-play-blocks': {
        name: 'फैमिली लर्निंग किट',
        description:
          'माता-पिता, भाई-बहनों और छोटे बच्चों के लिए साथ मिलकर खेलने और सीखने की मार्गदर्शित गतिविधियाँ।',
      },
      'electronics-utility-hub': {
        name: 'इलेक्ट्रॉनिक्स और यूटिलिटी हब',
        description:
          'दैनिक समस्याओं के समाधान के लिए डिज़ाइन किए गए कैलकुलेटर, सर्किट सहायक और मॉड्यूलर डिजिटल टूल्स।',
      },
    },
  },
  updates: {
    eyebrow: 'अपडेट्स',
    title: 'नवीनतम रिलीज़ और उपलब्धियाँ',
    description: 'NS labz.in के प्लेटफ़ॉर्म सुधार, नए लॉन्च और उत्पाद अपडेट देखें।',
    types: {
      release: 'रिलीज़',
      platform: 'प्लेटफ़ॉर्म',
      roadmap: 'रोडमैप',
    },
    items: {
      'upd-1': {
        title: 'स्वच्छ आइकन कार्ड और HD हीरो शोकेस अपडेट किया गया',
        summary:
          'सभी पाँच वास्तविक चित्रों को केवल शीर्ष HD हीरो स्लाइडर में रखा गया है और श्रेणी व ऐप कार्ड को आधुनिक वेक्टर आइकन में बदला गया है।',
      },
      'upd-2': {
        title: 'सुरक्षा सुदृढ़ीकरण और पूर्ण 20-भाषा अनुवाद पूरा हुआ',
        summary:
          'XSS इनपुट सैनिटाइज़ेशन, कंटेंट सिक्योरिटी पॉलिसी, सुरक्षित बाहरी लिंक, छिपा हुआ एडमिन रूट और संपूर्ण UI अनुवाद जोड़ा गया।',
      },
      'upd-3': {
        title: 'https://nslabz.in पर प्रोडक्शन लॉन्च के लिए तैयार',
        summary:
          'डार्क-मोड डिफ़ॉल्ट थीम, रिस्पॉन्सिव लेआउट, कानूनी नीति पृष्ठ और अरबी दाएँ-से-बाएँ समर्थन सेट किया गया।',
      },
    },
  },
  feedback: {
    eyebrow: 'फीडबैक',
    title: 'फीडबैक और नए विचार साझा करें',
    description: 'किसी भी NS labz.in उत्पाद के लिए सुझाव भेजें, समस्या बताएं या नया ऐप सुझाएं।',
    targetApp: 'एप्लिकेशन',
    generalStudio: 'सामान्य NS labz.in फीडबैक',
    feedbackType: 'प्रकार',
    types: {
      feedback: 'सामान्य फीडबैक',
      idea: 'फ़ीचर विचार',
      bug: 'बग रिपोर्ट',
    },
    rating: 'अनुभव रेटिंग',
    yourName: 'आपका नाम',
    yourNamePlaceholder: 'अपना नाम दर्ज करें',
    yourEmail: 'ईमेल (वैकल्पिक)',
    yourEmailPlaceholder: 'you@example.com',
    message: 'आपका संदेश',
    messagePlaceholder: 'बताएं कि आपको क्या अच्छा लगा या आगे क्या बनाना चाहिए...',
    securityNote: 'सुरक्षा के लिए सभी इनपुट सैनिटाइज़ किए जाते हैं।',
    submit: 'फीडबैक जमा करें',
    submittedTitle: 'आपके फीडबैक के लिए धन्यवाद',
    submittedBody: 'आपका संदेश दर्ज कर लिया गया है और समीक्षा के लिए कतार में है।',
    submitAnother: 'एक और प्रतिक्रिया भेजें',
    recentTitle: 'समीक्षित सामुदायिक फीडबैक',
    emptyList: 'अभी कोई स्वीकृत फीडबैक नहीं है। पहला विचार साझा करें।',
    validationError: 'कृपया अपना नाम और 10 से 1,000 अक्षरों का संदेश दर्ज करें।',
  },
  contact: {
    eyebrow: 'संपर्क',
    officialEmailLabel: 'आधिकारिक ईमेल',
    sendEmail: 'ईमेल भेजें',
    copyEmail: 'ईमेल कॉपी करें',
    copiedEmail: 'कॉपी हो गया',
    quickSubject: 'विषय',
    inquiryDefaultSubject: 'NS labz.in पूछताछ',
  },
  footer: {
    tagline: 'छोटे विचार। सार्थक समाधान।',
    madeInIndia: 'भारत में निर्मित',
    exploreHeading: 'एक्सप्लोर करें',
    contactHeading: 'संपर्क और जानकारी',
    appsAndTools: 'ऐप्स और टूल्स',
    privacyPolicy: 'गोपनीयता नीति',
    termsConditions: 'नियम और शर्तें',
    disclaimer: 'अस्वीकरण',
    cookieNotice: 'कुकी और डेटा सूचना',
    developerCredit: 'डेव: सुब्रमण्यन NR',
    copyright: '© 2027 NS labz.in. सर्वाधिकार सुरक्षित।',
  },
  legal: {
    titleSuffix: 'कानूनी जानकारी',
    lastUpdated: 'अंतिम अपडेट: 30 दिसंबर 2026',
    closeAria: 'कानूनी संवाद बंद करें',
    tabs: {
      privacy: 'गोपनीयता नीति',
      terms: 'नियम और शर्तें',
      disclaimer: 'अस्वीकरण',
      cookies: 'कुकी और डेटा सूचना',
    },
    docs: {
      privacy: {
        heading: 'गोपनीयता नीति',
        paragraphs: [
          'NS labz.in (https://nslabz.in) आपकी गोपनीयता का सम्मान करता है। हम किसी तीसरे पक्ष को व्यक्तिगत जानकारी नहीं बेचते या साझा नहीं करते।',
          'भाषा प्राथमिकता, फीडबैक और स्थानीय ड्राफ्ट आपके ब्राउज़र स्टोरेज में सुरक्षित रहते हैं।',
          'nslabz.india@gmail.com पर भेजे गए ईमेल का उपयोग केवल आपके प्रश्न का उत्तर देने के लिए किया जाता है।',
        ],
      },
      terms: {
        heading: 'नियम और शर्तें',
        paragraphs: [
          'https://nslabz.in का उपयोग करके आप साइट का सुरक्षित और वैध उपयोग करने के लिए सहमत होते हैं।',
          'NS labz.in ब्रांडिंग, लोगो और मूल सॉफ्टवेयर अवधारणाएँ NS labz.in की संपत्ति हैं।',
        ],
      },
      disclaimer: {
        heading: 'अस्वीकरण',
        paragraphs: [
          'https://nslabz.in पर उपलब्ध ऐप्स, कैलकुलेटर और योजना टूल्स केवल सहायक जानकारी के लिए हैं।',
          'लकड़ी कटिंग, इंटीरियर माप या इलेक्ट्रॉनिक्स कार्य से पहले सुरक्षा मानकों व मापों की स्वतंत्र पुष्टि करें।',
        ],
      },
      cookies: {
        heading: 'कुकी और डेटा सूचना',
        paragraphs: [
          'NS labz.in केवल आपकी चयनित भाषा और स्थानीय प्राथमिकताओं को याद रखने के लिए न्यूनतम ब्राउज़र स्टोरेज का उपयोग करता है।',
          'डिफ़ॉल्ट रूप से कोई तृतीय-पक्ष विज्ञापन कुकी सक्रिय नहीं है।',
        ],
      },
    },
  },
  admin: {
    title: 'एडमिन डैशबोर्ड',
    gateTitle: 'सुरक्षित एडमिन प्रवेश',
    gateBody:
      'एडमिन नियंत्रण सुरक्षित रूप से लॉक हैं। प्रवेश के लिए केवल दो अधिकृत NS labz.in ईमेल खातों का सत्यापित Firebase Authentication आवश्यक है। लोकल ब्राउज़र बायपास बंद कर दिया गया है।',
    cloudStatusLabel: 'क्लाउड ऑथ स्थिति',
    cloudConfigured: 'पर्यावरण वेरिएबल पाए गए (SDK सेटअप शेष है)',
    cloudNotConfigured: 'कनेक्ट नहीं है — साइन-इन के लिए Firebase सेटअप आवश्यक है',
    openLocalManager: 'लॉक किया गया',
    lock: 'लॉक करें',
    localBanner: 'एडमिन कार्यों के लिए सत्यापित Firebase Authentication आवश्यक है।',
    tabs: { feedback: 'फीडबैक', apps: 'ऐप्स', updates: 'अपडेट्स', settings: 'विज्ञापन और डोमेन' },
    stats: { totalApps: 'कुल ऐप्स', pendingFeedback: 'समीक्षा लंबित', approvedFeedback: 'स्वीकृत', updatesCount: 'अपडेट्स' },
    approve: 'स्वीकृत करें',
    archive: 'संग्रहित करें',
    delete: 'हटाएं',
    addApp: 'नया ऐप जोड़ें',
    addUpdate: 'अपडेट जोड़ें',
    cancel: 'रद्द करें',
    appNamePlaceholder: 'ऐप का नाम',
    appUrlPlaceholder: 'https://nslabz.in/#apps',
    appDescPlaceholder: 'संक्षिप्त विवरण (न्यूनतम 10 अक्षर)...',
    updateTitlePlaceholder: 'अपडेट शीर्षक',
    updateSummaryPlaceholder: 'सारांश (न्यूनतम 10 अक्षर)...',
    adsHeading: 'Google AdSense एकीकरण (वैकल्पिक)',
    adsNote: 'डिफ़ॉल्ट रूप से बंद है। स्वीकृति मिलने पर बाद में चालू करें।',
    adsEnabledLabel: 'विज्ञापन स्लॉट प्लेसहोल्डर दिखाएं',
    domainHeading: 'डोमेन और होस्टिंग (https://nslabz.in)',
    domainNote: 'होस्टिंग हेडर, HTTPS और CSP प्रोडक्शन डिप्लॉयमेंट के लिए तैयार हैं।',
  },
};
