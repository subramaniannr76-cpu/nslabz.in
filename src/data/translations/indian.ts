import type { DeepPartial, StudioTranslations } from '../../types/studio';

export const ta: DeepPartial<StudioTranslations> = {
  nav: { home: 'முகப்பு', categories: 'வகைகள்', apps: 'செயலிகள்', updates: 'புதுப்பிப்புகள்', feedback: 'கருத்துகள்', contact: 'தொடர்புக்கு', language: 'மொழி', menu: 'பட்டியல்', close: 'மூடு' },
  hero: {
    headline: 'சிறிய எண்ணங்கள். அர்த்தமுள்ள தீர்வுகள்.',
    headlineAccent: 'சிறந்த நாளை.',
    subheadline: 'தினசரி பணிகளை எளிதாக்கும் நடைமுறை டிஜிட்டல் செயலிகளை NS labz.in அனைத்து மொழிகளிலும் உருவாக்குகிறது.',
    exploreApps: 'செயலிகளைக் காண்க',
    browseCategories: 'வகைகளைப் பார்க்க',
    previousSlide: 'முந்தைய படம்',
    nextSlide: 'அடுத்த படம்',
    pauseAuto: 'நிறுத்து',
    playAuto: 'தொடர்',
    slideLabel: 'ஸ்லைடு',
    slideAlts: {
      'everyday-utility': 'பித்தளை விளக்கு மற்றும் மடிக்கணினியுடன் கூடிய நவீன ஸ்டுடியோ மேசை',
      'kids-learning': 'குழந்தைகள் வண்ணக் கட்டைகளுடன் விளையாடி கற்கிறார்கள்',
      'room-planner': 'நவீன மர வரவேற்பறை — 3D அறை திட்டமிடுபவர்',
      'woodcut-cnc': 'மரவேலை CNC பட்டறை — WoodCut Pro',
      'smart-systems': 'நவீன மின்னணு தொழில்நுட்பக் கட்டமைப்பு',
    },
  },
  categories: {
    eyebrow: 'வகைகள்',
    title: 'துறை வாரியாக தீர்வுகளைக் காண்க',
    description: 'தொடர்புடைய செயலிகளைப் பார்க்க ஒரு வகையைத் தேர்வுசெய்யவும்.',
    viewApps: 'செயலிகளைப் பார்க்க',
    toolSingular: 'கருவி',
    toolPlural: 'கருவிகள்',
    items: {
      'kids-learning': { name: 'குழந்தைகள் கற்றல்', desc: 'வடிவங்கள், நிறங்கள் மற்றும் கணிதத்திற்கான விளையாட்டு வழி கற்றல்.' },
      'everyday-utility': { name: 'தினசரி பயன்பாடு', desc: 'குடும்ப கற்றல் தொகுப்புகளும் எளிய வீட்டுக் கருவிகளும்.' },
      'room-planner': { name: '3D அறை திட்டமிடுபவர்', desc: 'அறை அமைப்பு மற்றும் மரச்சாமான்கள் திட்டமிடல்.' },
      'woodcut-cnc': { name: 'WoodCut Pro & CNC', desc: 'பலகை வெட்டு மேம்பாட்டாளர் மற்றும் பட்டறை கணக்கீடுகள்.' },
      'smart-systems': { name: 'ஸ்மார்ட் அமைப்புகள்', desc: 'கணக்கீட்டு கருவிகள் மற்றும் மின்னணு உதவியாளர்கள்.' },
    },
  },
  apps: {
    eyebrow: 'செயலிகள்',
    title: 'ஸ்டுடியோ செயலிகள் மற்றும் கருவிகள்',
    description: 'செயலில் உள்ள மற்றும் வரவிருக்கும் கருவிகளைப் பார்க்கவும்.',
    searchPlaceholder: 'செயலிகளைத் தேடுக...',
    allCategories: 'அனைத்து வகைகளும்',
    allStatuses: 'அனைத்து நிலைகளும்',
    openApp: 'திறக்க',
    giveFeedback: 'கருத்து அளிக்க',
    noResults: 'பொருத்தமான செயலிகள் இல்லை.',
    clearFilters: 'வடிகட்டியை நீக்கு',
    statuses: { live: 'செயலில்', beta: 'பீட்டா', in_development: 'உருவாக்கத்தில்', planned: 'திட்டமிடப்பட்டது' },
    catalog: {
      'woodcut-pro-cnc': { name: 'WoodCut Pro & CNC', description: 'பலகை வெட்டு அமைப்பை மேம்படுத்தி வீணாகும் பொருளைக் குறைக்கும் CNC திட்டமிடல் கருவி.' },
      'room-planner-3d': { name: '3D அறை திட்டமிடுபவர்', description: 'அறைகள் மற்றும் சமையலறை அமைப்பை துல்லியமான அளவுகளுடன் காட்சிப்படுத்தவும்.' },
      'kids-math-shapes': { name: 'குழந்தைகள் கணிதம் & வடிவங்கள்', description: 'குழந்தைகளுக்கான வடிவம், நிறம் மற்றும் எண்ணிக்கை கற்றல் பயிற்சிகள்.' },
      'early-play-blocks': { name: 'குடும்ப கற்றல் தொகுப்பு', description: 'பெற்றோரும் குழந்தைகளும் இணைந்து கற்கும் செயல்பாடுகள்.' },
      'electronics-utility-hub': { name: 'மின்னணு & பயன்பாட்டு மையம்', description: 'தினசரி சிக்கல்களுக்கு தீர்வளிக்கும் கணக்கீட்டு மற்றும் மின்னணு கருவிகள்.' },
    },
  },
  updates: {
    eyebrow: 'புதுப்பிப்புகள்',
    title: 'சமீபத்திய வெளியீடுகள்',
    description: 'NS labz.in-இன் புதிய மாற்றங்களை அறிந்துகொள்ளுங்கள்.',
    types: { release: 'வெளியீடு', platform: 'தளம்', roadmap: 'திட்டம்' },
    items: {
      'upd-1': { title: 'ஐகான் அட்டைகள் மற்றும் HD ஹீரோ ஸ்லைடர் மேம்பாடு', summary: 'படங்கள் ஹீரோ பகுதியில் மட்டுமே காட்டப்பட்டு, கீழே உள்ள அட்டைகள் நவீன ஐகான்களாக மாற்றப்பட்டுள்ளன.' },
      'upd-2': { title: 'பாதுகாப்பு மற்றும் 20 மொழி ஆதரவு நிறைவு', summary: 'XSS பாதுகாப்பு, CSP, மறைக்கப்பட்ட நிர்வாக வழி மற்றும் முழுமையான மொழிபெயர்ப்பு சேர்க்கப்பட்டது.' },
      'upd-3': { title: 'https://nslabz.in வெளியீட்டிற்குத் தயார்', summary: 'டார்க் மோட், சட்டப்பூர்வ பக்கங்கள் மற்றும் அரபு RTL அமைக்கப்பட்டது.' },
    },
  },
  feedback: {
    eyebrow: 'கருத்துகள்', title: 'கருத்துகளையும் புதிய யோசனைகளையும் பகிரவும்', description: 'எந்தவொரு NS labz.in செயலிக்கும் பரிந்துரைகள் அனுப்பலாம்.', targetApp: 'செயலி', generalStudio: 'பொதுவான NS labz.in கருத்து', feedbackType: 'வகை', types: { feedback: 'பொதுக் கருத்து', idea: 'புதிய யோசனை', bug: 'பிழை அறிக்கை' }, rating: 'மதிப்பீடு', yourName: 'பெயர்', yourNamePlaceholder: 'உங்கள் பெயரை உள்ளிடவும்', yourEmail: 'மின்னஞ்சல் (விருப்பம்)', yourEmailPlaceholder: 'you@example.com', message: 'செய்தி', messagePlaceholder: 'உங்கள் கருத்து அல்லது பரிந்துரையை எழுதவும்...', securityNote: 'பாதுகாப்பிற்காக அனைத்து உள்ளீடுகளும் சுத்திகரிக்கப்படுகின்றன.', submit: 'கருத்தை சமர்ப்பிக்கவும்', submittedTitle: 'உங்கள் கருத்திற்கு நன்றி', submittedBody: 'உங்கள் பதிவு ஆய்விற்காகச் சேமிக்கப்பட்டுள்ளது.', submitAnother: 'மற்றொன்றை அனுப்புக', recentTitle: 'பரிசீலிக்கப்பட்ட கருத்துகள்', emptyList: 'இன்னும் அங்கீகரிக்கப்பட்ட கருத்துகள் இல்லை.', validationError: 'பெயரும் 10 முதல் 1000 எழுத்துகள் கொண்ட செய்தியும் உள்ளிடவும்.',
  },
  contact: { eyebrow: 'தொடர்புக்கு', officialEmailLabel: 'அதிகாரப்பூர்வ மின்னஞ்சல்', sendEmail: 'மின்னஞ்சல் அனுப்பு', copyEmail: 'நகலெடு', copiedEmail: 'நகலெடுக்கப்பட்டது', quickSubject: 'பொருள்', inquiryDefaultSubject: 'NS labz.in விசாரணை' },
  footer: { tagline: 'சிறிய எண்ணங்கள். அர்த்தமுள்ள தீர்வுகள்.', madeInIndia: 'இந்தியாவில் உருவாக்கப்பட்டது', exploreHeading: 'ஆராய்க', contactHeading: 'தொடர்பு & தகவல்', appsAndTools: 'செயலிகள் & கருவிகள்', privacyPolicy: 'தனியுரிமைக் கொள்கை', termsConditions: 'விதிமுறைகள் & நிபந்தனைகள்', disclaimer: 'பொறுப்புத் துறப்பு', cookieNotice: 'குக்கி & தரவு அறிவிப்பு', developerCredit: 'உருவாக்கம்: Subramanian NR', copyright: '© 2027 NS labz.in. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.' },
  legal: { titleSuffix: 'சட்டத் தகவல்கள்', lastUpdated: 'கடைசியாகப் புதுப்பிக்கப்பட்டது: டிசம்பர் 30, 2026', closeAria: 'மூடு', tabs: { privacy: 'தனியுரிமைக் கொள்கை', terms: 'விதிமுறைகள் & நிபந்தனைகள்', disclaimer: 'பொறுப்புத் துறப்பு', cookies: 'தரவு அறிவிப்பு' } },
};

export const te: DeepPartial<StudioTranslations> = {
  nav: { home: 'హోమ్', categories: 'వర్గాలు', apps: 'యాప్‌లు', updates: 'అప్‌డేట్‌లు', feedback: 'ఫీడ్‌బ్యాక్', contact: 'సంప్రదించండి', language: 'భాష', menu: 'మెను', close: 'మూసివేయండి' },
  hero: { headline: 'చిన్న ఆలోచనలు. అర్థవంతమైన పరిష్కారాలు.', headlineAccent: 'మెరుగైన రేపు.', subheadline: 'రోజువారీ పనులను సులభతరం చేసే ఉపయోగకరమైన డిజిటల్ యాప్‌లను NS labz.in రూపొందిస్తుంది.', exploreApps: 'యాప్‌లను చూడండి', browseCategories: 'వర్గాలను చూడండి', previousSlide: 'మునుపటిది', nextSlide: 'తదుపరిది', pauseAuto: 'ఆపు', playAuto: 'ప్రారంభించు', slideLabel: 'స్లైడ్' },
  categories: { eyebrow: 'వర్గాలు', title: 'విభాగం వారీగా పరిష్కారాలు', description: 'సంబంధిత యాప్‌ల కోసం ఒక వర్గాన్ని ఎంచుకోండి.', viewApps: 'యాప్‌లు చూడండి', toolSingular: 'టూల్', toolPlural: 'టూల్స్', items: { 'kids-learning': { name: 'పిల్లల అభ్యాసం', desc: 'ఆకారాలు, రంగులు మరియు గణితంపై సరదా యాప్‌లు.' }, 'everyday-utility': { name: 'రోజువారీ ఉపయోగం', desc: 'కుటుంబ అభ్యాస కిట్లు మరియు సులభమైన సాధనాలు.' }, 'room-planner': { name: '3D రూమ్ ప్లానర్', desc: 'గదులు మరియు ఫర్నిచర్ లేఅవుట్ డిజైన్.' }, 'woodcut-cnc': { name: 'WoodCut Pro & CNC', desc: 'కలప కటింగ్ మరియు వర్క్‌షాప్ గణనలు.' }, 'smart-systems': { name: 'స్మార్ట్ సిస్టమ్స్', desc: 'కాలిక్యులేటర్లు మరియు ఎలక్ట్రానిక్స్ సహాయకాలు.' } } },
  apps: { eyebrow: 'యాప్‌లు', title: 'స్టూడియో యాప్‌లు & టూల్స్', description: 'అందుబాటులో ఉన్న మరియు రాబోయే టూల్స్ చూడండి.', searchPlaceholder: 'యాప్‌లను వెతకండి...', allCategories: 'అన్ని వర్గాలు', allStatuses: 'అన్ని స్థితులు', openApp: 'తెరవండి', giveFeedback: 'ఫీడ్‌బ్యాక్', noResults: 'యాప్‌లు కనుగొనబడలేదు.', clearFilters: 'ఫిల్టర్ తొలగించు', statuses: { live: 'లైవ్', beta: 'బీటా', in_development: 'అభివృద్ధిలో', planned: 'ప్రణాళికలో' }, catalog: { 'woodcut-pro-cnc': { name: 'WoodCut Pro & CNC', description: 'ప్లైవుడ్ కటింగ్ లేఅవుట్‌లను ఆప్టిమైజ్ చేసి వృథాను తగ్గించే సాధనం.' }, 'room-planner-3d': { name: '3D రూమ్ ప్లానర్', description: 'గదులు మరియు ఫర్నిచర్ అమరికను కొలతలతో ప్లాన్ చేయండి.' }, 'kids-math-shapes': { name: 'కిడ్స్ మ్యాథ్ & షేప్స్', description: 'పిల్లల కోసం ఆకారాలు, రంగులు మరియు లెక్కింపు అభ్యాసాలు.' }, 'early-play-blocks': { name: 'ఫ్యామిలీ లెర్నింగ్ కిట్', description: 'తల్లిదండ్రులు మరియు పిల్లలు కలిసి నేర్చుకునే బ్లాక్ ఆటలు.' }, 'electronics-utility-hub': { name: 'ఎలక్ట్రానిక్స్ & యుటిలిటీ హబ్', description: 'రోజువారీ పనుల కోసం కాలిక్యులేటర్లు మరియు సర్క్యూట్ సహాయకాలు.' } } },
  updates: { eyebrow: 'అప్‌డేట్‌లు', title: 'తాజా విడుదలలు', description: 'NS labz.in తాజా మార్పులను తెలుసుకోండి.', types: { release: 'విడుదల', platform: 'వేదిక', roadmap: 'రోడ్‌మ్యాప్' }, items: { 'upd-1': { title: 'ఐకాన్ కార్డులు & HD హీరో స్లైడర్ అప్‌డేట్', summary: 'చిత్రాలను హీరో స్లైడర్‌లో మాత్రమే ఉంచి కార్డులను ఆధునిక ఐకాన్‌లుగా మార్చాము.' }, 'upd-2': { title: 'భద్రత & 20 భాషల పూర్తి అనువాదం', summary: 'XSS భద్రత, CSP, రహస్య అడ్మిన్ మార్గం మరియు పూర్తి అనువాదం పూర్తయింది.' }, 'upd-3': { title: 'https://nslabz.in ప్రొడక్షన్ సిద్ధం', summary: 'డార్క్ మోడ్, చట్టపరమైన పేజీలు మరియు అరబిక్ RTL మద్దతు.' } } },
  feedback: { eyebrow: 'ఫీడ్‌బ్యాక్', title: 'అభిప్రాయాలు & ఆలోచనలు పంచుకోండి', description: 'ఏ యాప్ గురించి అయినా సూచనలు పంపండి.', targetApp: 'యాప్', generalStudio: 'సాధారణ ఫీడ్‌బ్యాక్', feedbackType: 'రకం', types: { feedback: 'సాధారణం', idea: 'కొత్త ఆలోచన', bug: 'బగ్ నివేదిక' }, rating: 'రేటింగ్', yourName: 'మీ పేరు', yourNamePlaceholder: 'పేరు నమోదు చేయండి', yourEmail: 'ఇమెయిల్ (ఐచ్ఛికం)', yourEmailPlaceholder: 'you@example.com', message: 'సందేశం', messagePlaceholder: 'మీ అభిప్రాయం రాయండి...', securityNote: 'భద్రత కోసం ఇన్‌పుట్‌లు శానిటైజ్ చేయబడతాయి.', submit: 'సమర్పించండి', submittedTitle: 'ధన్యవాదాలు', submittedBody: 'మీ అభిప్రాయం నమోదు చేయబడింది.', submitAnother: 'మరొకటి పంపండి', recentTitle: 'ఆమోదించిన అభిప్రాయాలు', emptyList: 'ఇంకా ఆమోదించిన అభిప్రాయాలు లేవు.', validationError: 'పేరు మరియు 10–1000 అక్షరాల సందేశం ఇవ్వండి.' },
  contact: { eyebrow: 'సంప్రదించండి', officialEmailLabel: 'అధికారిక ఇమెయిల్', sendEmail: 'ఇమెయిల్ పంపండి', copyEmail: 'కాపీ', copiedEmail: 'కాపీ అయింది', quickSubject: 'విషయం', inquiryDefaultSubject: 'NS labz.in విచారణ' },
  footer: { tagline: 'చిన్న ఆలోచనలు. అర్థవంతమైన పరిష్కారాలు.', madeInIndia: 'భారతదేశంలో తయారు చేయబడింది', exploreHeading: 'అన్వేషించండి', contactHeading: 'సంప్రదింపు & సమాచారం', appsAndTools: 'యాప్‌లు & టూల్స్', privacyPolicy: 'గోప్యతా విధానం', termsConditions: 'నిబంధనలు & షరతులు', disclaimer: 'డిస్‌క్లెయిమర్', cookieNotice: 'కుకీ & డేటా నోటీసు', developerCredit: 'డెవ్: Subramanian NR', copyright: '© 2027 NS labz.in. అన్ని హక్కులు ప్రత్యేకించబడినవి.' },
  legal: { titleSuffix: 'చట్టపరమైన సమాచారం', lastUpdated: 'చివరిగా నవీకరించబడింది: డిసెంబర్ 30, 2026', closeAria: 'మూసివేయండి', tabs: { privacy: 'గోప్యతా విధానం', terms: 'నిబంధనలు', disclaimer: 'డిస్‌క్లెయిమర్', cookies: 'డేటా నోటీసు' } },
};

export const kn: DeepPartial<StudioTranslations> = {
  nav: { home: 'ಮುಖಪುಟ', categories: 'ವರ್ಗಗಳು', apps: 'ಆಪ್‌ಗಳು', updates: 'ನವೀಕರಣಗಳು', feedback: 'ಪ್ರತಿಕ್ರಿಯೆ', contact: 'ಸಂಪರ್ಕಿಸಿ', language: 'ಭಾಷೆ', menu: 'ಮೆನು', close: 'ಮುಚ್ಚಿ' },
  hero: { headline: 'ಸಣ್ಣ ಆಲೋಚನೆಗಳು. ಅರ್ಥಪೂರ್ಣ ಪರಿಹಾರಗಳು.', headlineAccent: 'ಉತ್ತಮ ನಾಳೆ.', subheadline: 'ದೈನಂದಿನ ಕೆಲಸವನ್ನು ಸುಲಭಗೊಳಿಸುವ ಉಪಯುಕ್ತ ಡಿಜಿಟಲ್ ಅಪ್ಲಿಕೇಶನ್‌ಗಳನ್ನು NS labz.in ನಿರ್ಮಿಸುತ್ತದೆ.', exploreApps: 'ಆಪ್‌ಗಳನ್ನು ನೋಡಿ', browseCategories: 'ವರ್ಗಗಳನ್ನು ನೋಡಿ', previousSlide: 'ಹಿಂದಿನದು', nextSlide: 'ಮುಂದಿನದು', pauseAuto: 'ನಿಲ್ಲಿಸಿ', playAuto: 'ಚಾಲನೆ', slideLabel: 'ಸ್ಲೈಡ್' },
  categories: { eyebrow: 'ವರ್ಗಗಳು', title: 'ವಿಭಾಗಗಳ ಪ್ರಕಾರ ಪರಿಹಾರಗಳು', description: 'ಸಂಬಂಧಿತ ಆಪ್‌ಗಳನ್ನು ನೋಡಲು ವರ್ಗವನ್ನು ಆರಿಸಿ.', viewApps: 'ಆಪ್‌ಗಳನ್ನು ನೋಡಿ', toolSingular: 'ಉಪಕರಣ', toolPlural: 'ಉಪಕರಣಗಳು', items: { 'kids-learning': { name: 'ಮಕ್ಕಳ ಕಲಿಕೆ', desc: 'ಆಕಾರಗಳು, ಬಣ್ಣಗಳು ಮತ್ತು ಗಣಿತ ಕಲಿಕೆ ಆಪ್‌ಗಳು.' }, 'everyday-utility': { name: 'ದೈನಂದಿನ ಉಪಯುಕ್ತತೆ', desc: 'ಕುಟುಂಬ ಕಲಿಕೆ ಮತ್ತು ಮನೆ ಬಳಕೆಯ ಸರಳ ಪರಿಕರಗಳು.' }, 'room-planner': { name: '3D ರೂಮ್ ಪ್ಲಾನರ್', desc: 'ಕೊಠಡಿ ವಿನ್ಯಾಸ ಮತ್ತು ಪೀಠೋಪಕರಣ ಯೋಜನೆ.' }, 'woodcut-cnc': { name: 'WoodCut Pro & CNC', desc: 'ಮರ ಕತ್ತರಿಸುವಿಕೆ ಮತ್ತು ಕಾರ್ಯಾಗಾರ ಗಣನೆಗಳು.' }, 'smart-systems': { name: 'ಸ್ಮಾರ್ಟ್ ಸಿಸ್ಟಮ್ಸ್', desc: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಸಹಾಯಕಗಳು.' } } },
  apps: { eyebrow: 'ಆಪ್‌ಗಳು', title: 'ಸ್ಟುಡಿಯೋ ಆಪ್‌ಗಳು & ಉಪಕರಣಗಳು', description: 'ಲಭ್ಯವಿರುವ ಮತ್ತು ಮುಂಬರುವ ಆಪ್‌ಗಳನ್ನು ನೋಡಿ.', searchPlaceholder: 'ಆಪ್‌ಗಳನ್ನು ಹುಡುಕಿ...', allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು', allStatuses: 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು', openApp: 'ತೆರೆಯಿರಿ', giveFeedback: 'ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿ', noResults: 'ಯಾವುದೇ ಆಪ್ ಸಿಗಲಿಲ್ಲ.', clearFilters: 'ಫಿಲ್ಟರ್ ತೆರವು', statuses: { live: 'ಲೈವ್', beta: 'ಬೀಟಾ', in_development: 'ಅಭಿವೃದ್ಧಿಯಲ್ಲಿ', planned: 'ಯೋಜಿತ' }, catalog: { 'woodcut-pro-cnc': { name: 'WoodCut Pro & CNC', description: 'ಪ್ಲೈವುಡ್ ಕತ್ತರಿಸುವ ಯೋಜನೆಗಳನ್ನು ಉತ್ತಮಗೊಳಿಸಿ ವ್ಯರ್ಥವನ್ನು ಕಡಿಮೆ ಮಾಡಿ.' }, 'room-planner-3d': { name: '3D ರೂಮ್ ಪ್ಲಾನರ್', description: 'ಅಳತೆಗಳೊಂದಿಗೆ ಕೊಠಡಿಗಳು ಮತ್ತು ಪೀಠೋಪಕರಣಗಳನ್ನು ಯೋಜಿಸಿ.' }, 'kids-math-shapes': { name: 'ಕಿಡ್ಸ್ ಮ್ಯಾಥ್ & ಶೇಪ್ಸ್', description: 'ಮಕ್ಕಳಿಗಾಗಿ ಆಕಾರಗಳು, ಬಣ್ಣಗಳು ಮತ್ತು ಎಣಿಕೆ ಅಭ್ಯಾಸ.' }, 'early-play-blocks': { name: 'ಫ್ಯಾಮಿಲಿ ಲರ್ನಿಂಗ್ ಕಿಟ್', description: 'ಪೋಷಕರು ಮತ್ತು ಮಕ್ಕಳಿಗಾಗಿ ಬ್ಲಾಕ್ ಆಟಗಳ ಕಲಿಕೆ.' }, 'electronics-utility-hub': { name: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ & ಯುಟಿಲಿಟಿ ಹಬ್', description: 'ದೈನಂದಿನ ಸಮಸ್ಯೆಗಳಿಗೆ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು ಮತ್ತು ಸರ್ಕ್ಯೂಟ್ ಸಹಾಯಕಗಳು.' } } },
  updates: { eyebrow: 'ನವೀಕರಣಗಳು', title: 'ಇತ್ತೀಚಿನ ಬಿಡುಗಡೆಗಳು', description: 'NS labz.in ನ ಹೊಸ ಬದಲಾವಣೆಗಳು.', types: { release: 'ಬಿಡುಗಡೆ', platform: 'ವೇದಿಕೆ', roadmap: 'ಯೋಜನೆ' }, items: { 'upd-1': { title: 'ಐಕಾನ್ ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು HD ಹೀರೋ ಸ್ಲೈಡರ್', summary: 'ಚಿತ್ರಗಳನ್ನು ಹೀರೋ ಸ್ಲೈಡರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಸಿ ಕಾರ್ಡ್‌ಗಳನ್ನು ಆಧುನಿಕ ಐಕಾನ್‌ಗಳನ್ನಾಗಿ ಮಾಡಲಾಗಿದೆ.' }, 'upd-2': { title: 'ಭದ್ರತೆ ಮತ್ತು 20 ಭಾಷೆಗಳ ಅನುವಾದ ಪೂರ್ಣ', summary: 'XSS ರಕ್ಷಣೆ, CSP, ರಹಸ್ಯ ಆಡ್ಮಿನ್ ಪ್ರವೇಶ ಮತ್ತು ಪೂರ್ಣ UI ಅನುವಾದ.' }, 'upd-3': { title: 'https://nslabz.in ಬಿಡುಗಡೆಗೆ ಸಿದ್ಧ', summary: 'ಡಾರ್ಕ್ ಮೋಡ್, ಕಾನೂನು ಪುಟಗಳು ಮತ್ತು ಅರೇಬಿಕ್ RTL.' } } },
  feedback: { eyebrow: 'ಪ್ರತಿಕ್ರಿಯೆ', title: 'ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಆಲೋಚನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ', description: 'ಯಾವುದೇ ಆಪ್ ಬಗ್ಗೆ ಸಲಹೆ ಕಳುಹಿಸಿ.', targetApp: 'ಆಪ್', generalStudio: 'ಸಾಮಾನ್ಯ ಪ್ರತಿಕ್ರಿಯೆ', feedbackType: 'ವಿಧ', types: { feedback: 'ಸಾಮಾನ್ಯ', idea: 'ಹೊಸ ಆಲೋಚನೆ', bug: 'ದೋಷ ವರದಿ' }, rating: 'ರೇಟಿಂಗ್', yourName: 'ಹೆಸರು', yourNamePlaceholder: 'ಹೆಸರು ನಮೂದಿಸಿ', yourEmail: 'ಇಮೇಲ್ (ಐಚ್ಛಿಕ)', yourEmailPlaceholder: 'you@example.com', message: 'ಸಂದೇಶ', messagePlaceholder: 'ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಬರೆಯಿರಿ...', securityNote: 'ಭದ್ರತೆಗಾಗಿ ಎಲ್ಲಾ ಇನ್‌ಪುಟ್‌ಗಳನ್ನು ಶುದ್ಧೀಕರಿಸಲಾಗುತ್ತದೆ.', submit: 'ಸಲ್ಲಿಸಿ', submittedTitle: 'ಧನ್ಯವಾದಗಳು', submittedBody: 'ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ದಾಖಲಾಗಿದೆ.', submitAnother: 'ಮತ್ತೊಂದು ಕಳುಹಿಸಿ', recentTitle: 'ಅನುಮೋದಿತ ಪ್ರತಿಕ್ರಿಯೆಗಳು', emptyList: 'ಇನ್ನೂ ಯಾವುದೇ ಅನುಮೋದಿತ ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲ.', validationError: 'ಹೆಸರು ಮತ್ತು 10–1000 ಅಕ್ಷರಗಳ ಸಂದೇಶ ನೀಡಿ.' },
  contact: { eyebrow: 'ಸಂಪರ್ಕಿಸಿ', officialEmailLabel: 'ಅಧಿಕೃತ ಇಮೇಲ್', sendEmail: 'ಇಮೇಲ್ ಕಳುಹಿಸಿ', copyEmail: 'ನಕಲಿಸಿ', copiedEmail: 'ನಕಲಿಸಲಾಗಿದೆ', quickSubject: 'ವಿಷಯ', inquiryDefaultSubject: 'NS labz.in ವಿಚಾರಣೆ' },
  footer: { tagline: 'ಸಣ್ಣ ಆಲೋಚನೆಗಳು. ಅರ್ಥಪೂರ್ಣ ಪರಿಹಾರಗಳು.', madeInIndia: 'ಭಾರತದಲ್ಲಿ ತಯಾರಿಸಲಾಗಿದೆ', exploreHeading: 'ಅನ್ವೇಷಿಸಿ', contactHeading: 'ಸಂಪರ್ಕ & ಮಾಹಿತಿ', appsAndTools: 'ಆಪ್‌ಗಳು & ಉಪಕರಣಗಳು', privacyPolicy: 'ಗೌಪ್ಯತಾ ನೀತಿ', termsConditions: 'ನಿಯಮಗಳು & ಷರತ್ತುಗಳು', disclaimer: 'ಹಕ್ಕುತ್ಯಾಗ', cookieNotice: 'ಕುಕೀ & ಡೇಟಾ ಸೂಚನೆ', developerCredit: 'ಡೆವ್: Subramanian NR', copyright: '© 2027 NS labz.in. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.' },
  legal: { titleSuffix: 'ಕಾನೂನು ಮಾಹಿತಿ', lastUpdated: 'ಕೊನೆಯ ನವೀಕರಣ: ಡಿಸೆಂಬರ್ 30, 2026', closeAria: 'ಮುಚ್ಚಿ', tabs: { privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ', terms: 'ನಿಯಮಗಳು', disclaimer: 'ಹಕ್ಕುತ್ಯಾಗ', cookies: 'ಡೇಟಾ ಸೂಚನೆ' } },
};

export const bn: DeepPartial<StudioTranslations> = {
  nav: { home: 'হোম', categories: 'বিভাগ', apps: 'অ্যাপস', updates: 'আপডেট', feedback: 'মতামত', contact: 'যোগাযোগ', language: 'ভাষা', menu: 'মেনু', close: 'বন্ধ করুন' },
  hero: { headline: 'ছোট ধারণা। অর্থবহ সমাধান।', headlineAccent: 'একটি সুন্দর আগামীকাল।', subheadline: 'NS labz.in দৈনন্দিন কাজ সহজ করার জন্য নির্ভরযোগ্য ডিজিটাল অ্যাপ তৈরি করে।', exploreApps: 'অ্যাপস দেখুন', browseCategories: 'বিভাগ দেখুন', previousSlide: 'আগেরটি', nextSlide: 'পরেরটি', pauseAuto: 'থামান', playAuto: 'চালান', slideLabel: 'স্লাইড' },
  categories: { eyebrow: 'বিভাগ', title: 'বিভাগ অনুযায়ী সমাধান', description: 'সংশ্লিষ্ট অ্যাপ দেখতে একটি বিভাগ বেছে নিন।', viewApps: 'অ্যাপস দেখুন', toolSingular: 'টুল', toolPlural: 'টুলস', items: { 'kids-learning': { name: 'শিশুদের শিক্ষা', desc: 'আকৃতি, রঙ ও গণিতের মজার শেখার অ্যাপ।' }, 'everyday-utility': { name: 'দৈনন্দিন ব্যবহার', desc: 'পারিবারিক শেখার কিট ও ঘরের কাজের টুল।' }, 'room-planner': { name: '3D রুম প্ল্যানার', desc: 'ঘরের নকশা ও আসবাব সাজানোর পরিকল্পনা।' }, 'woodcut-cnc': { name: 'WoodCut Pro ও CNC', desc: 'কাঠ কাটার অপটিমাইজার ও ওয়ার্কশপ হিসাব।' }, 'smart-systems': { name: 'স্মার্ট সিস্টেম', desc: 'ক্যালকুলেটর ও ইলেকট্রনিক্স সহায়ক।' } } },
  apps: { eyebrow: 'অ্যাপস', title: 'স্টুডিও অ্যাপস ও টুলস', description: 'উপলব্ধ এবং আসন্ন অ্যাপসমূহ দেখুন।', searchPlaceholder: 'অ্যাপ খুঁজুন...', allCategories: 'সব বিভাগ', allStatuses: 'সব অবস্থা', openApp: 'খুলুন', giveFeedback: 'মতামত দিন', noResults: 'কোনো অ্যাপ পাওয়া যায়নি।', clearFilters: 'ফিল্টার মুছুন', statuses: { live: 'লাইভ', beta: 'বিটা', in_development: 'নির্মাণাধীন', planned: 'পরিকল্পিত' }, catalog: { 'woodcut-pro-cnc': { name: 'WoodCut Pro ও CNC', description: 'প্লাইউড কাটার লেআউট অপটিমাইজ করে অপচয় কমান।' }, 'room-planner-3d': { name: '3D রুম প্ল্যানার', description: 'সঠিক মাপসহ ঘর ও আসবাবের বিন্যাস পরিকল্পনা করুন।' }, 'kids-math-shapes': { name: 'কিডস ম্যাথ ও শেপস', description: 'শিশুদের জন্য আকৃতি, রঙ ও গণনার মজার অনুশীলন।' }, 'early-play-blocks': { name: 'ফ্যামিলি লার্নিং কিট', description: 'বাবা-মা ও শিশুদের একসাথে ব্লক খেলার শিক্ষা।' }, 'electronics-utility-hub': { name: 'ইলেকট্রনিক্স ও ইউটিলিটি হাব', description: 'দৈনন্দিন সমস্যার সমাধানে ক্যালকুলেটর ও সার্কিট টুল।' } } },
  updates: { eyebrow: 'আপডেট', title: 'সর্বশেষ প্রকাশনা', description: 'NS labz.in-এর নতুন পরিবর্তন জানুন।', types: { release: 'প্রকাশ', platform: 'প্ল্যাটফর্ম', roadmap: 'রোডম্যাপ' }, items: { 'upd-1': { title: 'আইকন কার্ড ও HD হিরো স্লাইডার আপডেট', summary: 'পাঁচটি ছবি কেবল হিরো স্লাইডারে রাখা হয়েছে এবং কার্ডে আধুনিক আইকন যুক্ত হয়েছে।' }, 'upd-2': { title: 'নিরাপত্তা ও ২০ ভাষার অনুবাদ সম্পন্ন', summary: 'XSS সুরক্ষা, CSP, গোপন অ্যাডমিন রুট এবং সম্পূর্ণ অনুবাদ।' }, 'upd-3': { title: 'https://nslabz.in প্রকাশের জন্য প্রস্তুত', summary: 'ডার্ক মোড, আইনি পৃষ্ঠা ও আরবি RTL সমর্থন।' } } },
  feedback: { eyebrow: 'মতামত', title: 'মতামত ও নতুন ধারণা শেয়ার করুন', description: 'যেকোনো অ্যাপ সম্পর্কে পরামর্শ পাঠান।', targetApp: 'অ্যাপ', generalStudio: 'সাধারণ মতামত', feedbackType: 'ধরন', types: { feedback: 'সাধারণ', idea: 'নতুন ধারণা', bug: 'বাগ রিপোর্ট' }, rating: 'রেটিং', yourName: 'নাম', yourNamePlaceholder: 'আপনার নাম লিখুন', yourEmail: 'ইমেইল (ঐচ্ছিক)', yourEmailPlaceholder: 'you@example.com', message: 'বার্তা', messagePlaceholder: 'আপনার মতামত লিখুন...', securityNote: 'নিরাপত্তার জন্য ইনপুটগুলো স্যানিটাইজ করা হয়।', submit: 'জমা দিন', submittedTitle: 'ধন্যবাদ', submittedBody: 'আপনার মতামত সংরক্ষিত হয়েছে।', submitAnother: 'আরও একটি পাঠান', recentTitle: 'অনুমোদিত মতামত', emptyList: 'এখনও কোনো অনুমোদিত মতামত নেই।', validationError: 'নাম ও ১০–১০০০ অক্ষরের বার্তা লিখুন।' },
  contact: { eyebrow: 'যোগাযোগ', officialEmailLabel: 'অফিসিয়াল ইমেইল', sendEmail: 'ইমেইল পাঠান', copyEmail: 'কপি করুন', copiedEmail: 'কপি হয়েছে', quickSubject: 'বিষয়', inquiryDefaultSubject: 'NS labz.in অনুসন্ধান' },
  footer: { tagline: 'ছোট ধারণা। অর্থবহ সমাধান।', madeInIndia: 'ভারতে নির্মিত', exploreHeading: 'এক্সপ্লোর', contactHeading: 'যোগাযোগ ও তথ্য', appsAndTools: 'অ্যাপস ও টুলস', privacyPolicy: 'গোপনীয়তা নীতি', termsConditions: 'শর্তাবলী', disclaimer: 'দাবিত্যাগ', cookieNotice: 'কুকি ও ডেটা বিজ্ঞপ্তি', developerCredit: 'ডেভ: Subramanian NR', copyright: '© 2027 NS labz.in. সর্বস্বত্ব সংরক্ষিত।' },
  legal: { titleSuffix: 'আইনি তথ্য', lastUpdated: 'সর্বশেষ আপডেট: ৩০ ডিসেম্বর ২০২৬', closeAria: 'বন্ধ করুন', tabs: { privacy: 'গোপনীয়তা নীতি', terms: 'শর্তাবলী', disclaimer: 'দাবিত্যাগ', cookies: 'ডেটা বিজ্ঞপ্তি' } },
};
