import type { LanguageCode, UpdateEntry } from '../types';

export interface LocalizedUpdateText {
  title: string;
  summary: string;
}

/**
 * Dynamic translations for existing seeded Announcements / Updates across
 * all 20 supported languages in the project.
 * Preserves the exact original meaning, IDs, categories, dates, ordering,
 * status, and metadata of every announcement.
 */
export const UPDATE_TRANSLATIONS: Record<string, Record<LanguageCode, LocalizedUpdateText>> = {
  'upd-demo-1': {
    en: {
      title: 'Welcome to the official NS LABZ digital platform',
      summary:
        'This sample announcement illustrates where official company news, release milestones, and service notices will appear. Our roadmap targets approximately one tested application per month.',
    },
    ml: {
      title: 'ഔദ്യോഗിക NS LABZ ഡിജിറ്റൽ പ്ലാറ്റ്‌ഫോമിലേക്ക് സ്വാഗതം',
      summary:
        'കമ്പനിയുടെ ഔദ്യോഗിക വാർത്തകളും, പുതിയ റിലീസ് നാഴികക്കല്ലുകളും, സേവന അറിയിപ്പുകളും ഇവിടെയാണ് പ്രത്യക്ഷപ്പെടുക എന്ന് ഈ മാതൃകാ അറിയിപ്പ് കാണിക്കുന്നു. മാസത്തിൽ ഏകദേശം ഒരു പരീക്ഷിച്ച ആപ്ലിക്കേഷൻ വീതം പുറത്തിറക്കാനാണ് ഞങ്ങളുടെ ലക്ഷ്യം.',
    },
    hi: {
      title: 'आधिकारिक NS LABZ डिजिटल प्लेटफ़ॉर्म पर आपका स्वागत है',
      summary:
        'यह नमूना घोषणा दर्शाती है कि कंपनी की आधिकारिक खबरें, रिलीज़ मील के पत्थर और सेवा सूचनाएँ कहाँ दिखाई देंगी। हमारा रोडमैप प्रति माह लगभग एक परीक्षित एप्लिकेशन जारी करने का लक्ष्य रखता है।',
    },
    ar: {
      title: 'مرحبًا بكم في المنصة الرقمية الرسمية لـ NS LABZ',
      summary:
        'يوضح هذا الإعلان التجريبي المكان الذي ستظهر فيه أخبار الشركة الرسمية، ومراحل الإصدار، وإشعارات الخدمة. تستهدف خطتنا إطلاق تطبيق واحد مُختبَر تقريبًا كل شهر.',
    },
    fr: {
      title: 'Bienvenue sur la plateforme numérique officielle NS LABZ',
      summary:
        'Cette annonce d’exemple montre où apparaîtront les actualités officielles de l’entreprise, les étapes de sortie et les avis de service. Notre feuille de route vise environ une application testée par mois.',
    },
    es: {
      title: 'Bienvenido a la plataforma digital oficial de NS LABZ',
      summary:
        'Este anuncio de ejemplo muestra dónde aparecerán las noticias oficiales de la empresa, los hitos de lanzamiento y los avisos de servicio. Nuestra hoja de ruta apunta a aproximadamente una aplicación probada al mes.',
    },
    de: {
      title: 'Willkommen auf der offiziellen digitalen Plattform von NS LABZ',
      summary:
        'Diese Beispielankündigung zeigt, wo offizielle Unternehmensneuigkeiten, Release-Meilensteine und Servicehinweise erscheinen werden. Unsere Roadmap sieht etwa eine getestete Anwendung pro Monat vor.',
    },
    zh: {
      title: '欢迎访问 NS LABZ 官方数字平台',
      summary:
        '本示例公告展示了公司官方新闻、发布里程碑和服务通知的显示位置。我们的路线图目标是每月推出大约一款经过测试的应用。',
    },
    ja: {
      title: 'NS LABZ 公式デジタルプラットフォームへようこそ',
      summary:
        'このサンプルのお知らせは、公式ニュース、リリースの節目、サービス通知が表示される場所を示しています。当社のロードマップでは、毎月およそ1本のテスト済みアプリの公開を目指しています。',
    },
    pt: {
      title: 'Bem-vindo à plataforma digital oficial da NS LABZ',
      summary:
        'Este anúncio de exemplo ilustra onde aparecerão as notícias oficiais da empresa, os marcos de lançamento e os avisos de serviço. Nosso roteiro prevê aproximadamente um aplicativo testado por mês.',
    },
    ru: {
      title: 'Добро пожаловать на официальную цифровую платформу NS LABZ',
      summary:
        'Это пример объявления, показывающий, где будут публиковаться официальные новости компании, этапы выпусков и сервисные уведомления. Наша дорожная карта предполагает выпуск примерно одного протестированного приложения в месяц.',
    },
    ta: {
      title: 'அதிகாரப்பூர்வ NS LABZ டிஜிட்டல் தளத்திற்கு வரவேற்கிறோம்',
      summary:
        'நிறுவனத்தின் அதிகாரப்பூர்வ செய்திகள், வெளியீட்டு மைல்கற்கள் மற்றும் சேவை அறிவிப்புகள் எங்கு தோன்றும் என்பதை இந்த மாதிரி அறிவிப்பு காட்டுகிறது. மாதத்திற்கு சுமார் ஒரு சோதிக்கப்பட்ட செயலியை வெளியிடுவது எங்கள் திட்டமாகும்.',
    },
    te: {
      title: 'అధికారిక NS LABZ డిజిటల్ ప్లాట్‌ఫారమ్‌కు స్వాగతం',
      summary:
        'సంస్థ అధికారిక వార్తలు, విడుదల మైలురాళ్లు మరియు సేవా ప్రకటనలు ఎక్కడ కనిపిస్తాయో ఈ నమూనా ప్రకటన చూపిస్తుంది. నెలకు సుమారు ఒక పరీక్షించిన యాప్‌ను విడుదల చేయడం మా లక్ష్యం.',
    },
    kn: {
      title: 'ಅಧಿಕೃತ NS LABZ ಡಿಜಿಟಲ್ ವೇದಿಕೆಗೆ ಸುಸ್ವಾಗತ',
      summary:
        'ಕಂಪನಿಯ ಅಧಿಕೃತ ಸುದ್ದಿಗಳು, ಬಿಡುಗಡೆ ಮೈಲಿಗಲ್ಲುಗಳು ಮತ್ತು ಸೇವಾ ಪ್ರಕಟಣೆಗಳು ಎಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ ಎಂಬುದನ್ನು ಈ ಮಾದರಿ ಪ್ರಕಟಣೆ ತೋರಿಸುತ್ತದೆ. ತಿಂಗಳಿಗೆ ಸುಮಾರು ಒಂದು ಪರೀಕ್ಷಿಸಿದ ಅಪ್ಲಿಕೇಶನ್ ಬಿಡುಗಡೆ ಮಾಡುವುದು ನಮ್ಮ ಗುರಿಯಾಗಿದೆ.',
    },
    bn: {
      title: 'অফিশিয়াল NS LABZ ডিজিটাল প্ল্যাটফর্মে স্বাগতম',
      summary:
        'এই নমুনা ঘোষণাটি দেখায় যে কোম্পানির অফিশিয়াল খবর, রিলিজের মাইলফলক এবং পরিষেবা সংক্রান্ত বিজ্ঞপ্তিগুলি কোথায় প্রকাশিত হবে। আমাদের রোডম্যাপে প্রতি মাসে প্রায় একটি করে পরীক্ষিত অ্যাপ্লিকেশন প্রকাশের লক্ষ্য রয়েছে।',
    },
    id: {
      title: 'Selamat datang di platform digital resmi NS LABZ',
      summary:
        'Pengumuman contoh ini menunjukkan di mana berita resmi perusahaan, tonggak rilis, dan pemberitahuan layanan akan tampil. Peta jalan kami menargetkan sekitar satu aplikasi teruji setiap bulan.',
    },
    ko: {
      title: '공식 NS LABZ 디지털 플랫폼에 오신 것을 환영합니다',
      summary:
        '이 샘플 공지는 회사의 공식 소식, 출시 마일스톤 및 서비스 안내가 표시될 위치를 보여줍니다. 당사 로드맵은 매월 약 하나의 테스트를 거친 애플리케이션을 출시하는 것을 목표로 합니다.',
    },
    tr: {
      title: 'Resmi NS LABZ dijital platformuna hoş geldiniz',
      summary:
        'Bu örnek duyuru, resmi şirket haberlerinin, sürüm dönüm noktalarının ve hizmet bildirimlerinin nerede görüneceğini gösterir. Yol haritamız ayda yaklaşık bir test edilmiş uygulama yayınlamayı hedeflemektedir.',
    },
    vi: {
      title: 'Chào mừng đến với nền tảng kỹ thuật số chính thức của NS LABZ',
      summary:
        'Thông báo mẫu này minh họa nơi sẽ hiển thị tin tức chính thức của công ty, các cột mốc phát hành và thông báo dịch vụ. Lộ trình của chúng tôi hướng tới khoảng một ứng dụng đã được kiểm thử mỗi tháng.',
    },
    th: {
      title: 'ยินดีต้อนรับสู่แพลตฟอร์มดิจิทัลอย่างเป็นทางการของ NS LABZ',
      summary:
        'ประกาศตัวอย่างนี้แสดงตำแหน่งที่จะแสดงข่าวสารอย่างเป็นทางการของบริษัท ความคืบหน้าของการเปิดตัว และประกาศเกี่ยวกับบริการ แผนงานของเราตั้งเป้าเปิดตัวแอปพลิเคชันที่ผ่านการทดสอบประมาณเดือนละหนึ่งแอป',
    },
  },
  'upd-demo-2': {
    en: {
      title: 'WoodCut Pro enters structured design and calculation verification',
      summary:
        'Sample roadmap update: We are validating sheet cut-list math, kerf tolerances, and metric/imperial formatting ahead of our first public testing release.',
    },
    ml: {
      title: 'WoodCut Pro ഘടനാപരമായ രൂപകൽപ്പനയും കണക്കുകൂട്ടൽ പരിശോധനയും ആരംഭിച്ചു',
      summary:
        'മാതൃകാ റോഡ്‌മാപ്പ് അപ്‌ഡേറ്റ്: ആദ്യ പൊതു പരീക്ഷണ പതിപ്പിന് മുന്നോടിയായി ഞങ്ങൾ ഷീറ്റ് കട്ട്-ലിസ്റ്റ് കണക്കുകൾ, ബ്ലേഡ് കർഫ് അളവുകൾ, മെട്രിക്/ഇംപീരിയൽ ഫോർമാറ്റിംഗ് എന്നിവ പരിശോധിച്ചുവരികയാണ്.',
    },
    hi: {
      title: 'WoodCut Pro संरचित डिज़ाइन और गणना सत्यापन के चरण में पहुँचा',
      summary:
        'नमूना रोडमैप अपडेट: अपनी पहली सार्वजनिक परीक्षण रिलीज़ से पहले हम शीट कट-लिस्ट गणित, केर्फ़ टॉलरेंस और मीट्रिक/इंपीरियल फ़ॉर्मेटिंग का सत्यापन कर रहे हैं।',
    },
    ar: {
      title: 'WoodCut Pro يدخل مرحلة التصميم المنظّم والتحقق من الحسابات',
      summary:
        'تحديث تجريبي لخارطة الطريق: نعمل حاليًا على التحقق من حسابات قوائم قص الألواح، وسماكة شفرة المنشار (kerf)، وتنسيق الوحدات المترية والإمبراطورية قبل أول إصدار اختباري عام.',
    },
    fr: {
      title: 'WoodCut Pro entre en phase de conception structurée et de vérification des calculs',
      summary:
        'Mise à jour d’exemple de la feuille de route : nous validons les calculs de listes de débit de panneaux, les tolérances de trait de scie (kerf) et le formatage métrique/impérial avant la première version de test publique.',
    },
    es: {
      title: 'WoodCut Pro entra en diseño estructurado y verificación de cálculos',
      summary:
        'Actualización de ejemplo de la hoja de ruta: estamos validando las matemáticas de listas de corte de tableros, las tolerancias de corte (kerf) y el formato métrico/imperial antes de nuestra primera versión pública de prueba.',
    },
    de: {
      title: 'WoodCut Pro tritt in die strukturierte Design- und Berechnungsprüfung ein',
      summary:
        'Beispiel-Roadmap-Update: Wir überprüfen die Zuschnittlisten-Berechnungen, Sägeblattstärken (Kerf-Toleranzen) sowie die metrische/imperiale Formatierung vor unserer ersten öffentlichen Testversion.',
    },
    zh: {
      title: 'WoodCut Pro 进入结构化设计与计算验证阶段',
      summary:
        '示例路线图更新：在首次公开测试发布之前，我们正在验证板材切割清单计算、锯缝公差（kerf）以及公制/英制格式显示。',
    },
    ja: {
      title: 'WoodCut Pro が体系的な設計と計算検証フェーズに入りました',
      summary:
        'サンプルのロードマップ更新：最初の一般テスト公開に向けて、シートのカットリスト計算、鋸刃の切り代（カーフ）公差、メートル法・ヤードポンド法の表示形式を検証しています。',
    },
    pt: {
      title: 'WoodCut Pro entra em design estruturado e verificação de cálculos',
      summary:
        'Atualização de exemplo do roteiro: estamos validando os cálculos de lista de corte de chapas, as tolerâncias de serra (kerf) e a formatação métrica/imperial antes do nosso primeiro lançamento público de testes.',
    },
    ru: {
      title: 'WoodCut Pro переходит к структурированному проектированию и проверке расчётов',
      summary:
        'Пример обновления дорожной карты: перед первым публичным тестовым выпуском мы проверяем расчёты карт раскроя листов, допуски пропила (kerf) и форматирование метрических и дюймовых единиц.',
    },
    ta: {
      title: 'WoodCut Pro கட்டமைக்கப்பட்ட வடிவமைப்பு மற்றும் கணக்கீட்டு சரிபார்ப்பில் நுழைகிறது',
      summary:
        'மாதிரி திட்டப் புதுப்பிப்பு: எங்கள் முதல் பொது சோதனை வெளியீட்டிற்கு முன்பாக, பலகை வெட்டுப்பட்டியல் கணக்கீடுகள், ரம்பத் தடிமன் (kerf) அளவுகள் மற்றும் மெட்ரிக்/இம்பீரியல் வடிவமைப்பைச் சரிபார்த்து வருகிறோம்.',
    },
    te: {
      title: 'WoodCut Pro నిర్మాణాత్మక డిజైన్ మరియు గణన ధృవీకరణ దశలోకి ప్రవేశించింది',
      summary:
        'నమూనా రోడ్‌మ్యాప్ అప్‌డేట్: మా మొదటి పబ్లిక్ టెస్టింగ్ విడుదలకు ముందు షీట్ కట్-లిస్ట్ గణితం, కెర్ఫ్ టాలరెన్సులు మరియు మెట్రిక్/ఇంపీరియల్ ఫార్మాటింగ్‌ను మేము ధృవీకరిస్తున్నాము.',
    },
    kn: {
      title: 'WoodCut Pro ವ್ಯವಸ್ಥಿತ ವಿನ್ಯಾಸ ಮತ್ತು ಲೆಕ್ಕಾಚಾರ ಪರಿಶೀಲನೆ ಹಂತಕ್ಕೆ ಪ್ರವೇಶಿಸಿದೆ',
      summary:
        'ಮಾದರಿ ರೋಡ್‌ಮ್ಯಾಪ್ ನವೀಕರಣ: ನಮ್ಮ ಮೊದಲ ಸಾರ್ವಜನಿಕ ಪರೀಕ್ಷಾ ಬಿಡುಗಡೆಗೆ ಮುನ್ನ ಶೀಟ್ ಕಟ್-ಲಿಸ್ಟ್ ಗಣಿತ, ಕರ್ಫ್ ಸಹಿಷ್ಣುತೆಗಳು ಮತ್ತು ಮೆಟ್ರಿಕ್/ಇಂಪೀರಿಯಲ್ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ ಅನ್ನು ನಾವು ಪರಿಶೀಲಿಸುತ್ತಿದ್ದೇವೆ.',
    },
    bn: {
      title: 'WoodCut Pro কাঠামোবদ্ধ নকশা ও হিসাব যাচাইকরণ পর্যায়ে প্রবেশ করেছে',
      summary:
        'নমুনা রোডম্যাপ আপডেট: আমাদের প্রথম পাবলিক টেস্টিং রিলিজের আগে আমরা শিট কাট-লিস্টের হিসাব, কার্ফ টলারেন্স এবং মেট্রিক/ইম্পেরিয়াল ফরম্যাটিং যাচাই করছি।',
    },
    id: {
      title: 'WoodCut Pro memasuki tahap desain terstruktur dan verifikasi perhitungan',
      summary:
        'Pembaruan contoh peta jalan: kami sedang memvalidasi perhitungan daftar potong lembaran, toleransi bilah gergaji (kerf), serta format metrik/imperial menjelang rilis uji coba publik pertama kami.',
    },
    ko: {
      title: 'WoodCut Pro가 체계적인 설계 및 계산 검증 단계에 진입했습니다',
      summary:
        '샘플 로드맵 업데이트: 첫 번째 공개 테스트 출시에 앞서 판재 재단 목록 계산, 톱날 두께(kerf) 허용오차 및 미터법/야드파운드법 표기를 검증하고 있습니다.',
    },
    tr: {
      title: 'WoodCut Pro yapılandırılmış tasarım ve hesaplama doğrulama aşamasına girdi',
      summary:
        'Örnek yol haritası güncellemesi: İlk herkese açık test sürümümüzden önce levha kesim listesi hesaplamalarını, testere payı (kerf) toleranslarını ve metrik/emperyal biçimlendirmeyi doğruluyoruz.',
    },
    vi: {
      title: 'WoodCut Pro bước vào giai đoạn thiết kế có cấu trúc và kiểm chứng phép tính',
      summary:
        'Cập nhật lộ trình mẫu: chúng tôi đang kiểm chứng phép tính danh sách cắt tấm, dung sai mạch cưa (kerf) và định dạng hệ mét/hệ Anh trước bản thử nghiệm công khai đầu tiên.',
    },
    th: {
      title: 'WoodCut Pro เข้าสู่ขั้นตอนการออกแบบอย่างเป็นระบบและการตรวจสอบการคำนวณ',
      summary:
        'อัปเดตแผนงานตัวอย่าง: เรากำลังตรวจสอบความถูกต้องของการคำนวณรายการตัดแผ่นไม้ ค่าเผื่อใบเลื่อย (kerf) และรูปแบบหน่วยเมตริก/อิมพีเรียลก่อนการเปิดตัวรุ่นทดสอบสาธารณะครั้งแรก',
    },
  },
  'upd-demo-3': {
    en: {
      title: 'Ten-language interface with right-to-left Arabic layout',
      summary:
        'Sample platform note: Visitors can switch between Malayalam, English, Hindi, Arabic (RTL), French, Spanish, German, Chinese, Japanese, and Portuguese, with their preference remembered locally.',
    },
    ml: {
      title: 'വലത്തുനിന്ന് ഇടത്തോട്ടുള്ള അറബിക് ലേഔട്ടുള്ള പത്ത് ഭാഷാ ഇന്റർഫേസ്',
      summary:
        'മാതൃകാ പ്ലാറ്റ്‌ഫോം കുറിപ്പ്: സന്ദർശകർക്ക് മലയാളം, ഇംഗ്ലീഷ്, ഹിന്ദി, അറബിക് (RTL), ഫ്രഞ്ച്, സ്പാനിഷ്, ജർമ്മൻ, ചൈനീസ്, ജാപ്പനീസ്, പോർച്ചുഗീസ് എന്നീ ഭാഷകൾ തമ്മിൽ മാറാനും, തിരഞ്ഞെടുത്ത ഭാഷ പ്രാദേശികമായി ഓർമ്മിച്ചുവയ്ക്കാനും കഴിയും.',
    },
    hi: {
      title: 'दाएँ-से-बाएँ अरबी लेआउट के साथ दस-भाषा इंटरफ़ेस',
      summary:
        'नमूना प्लेटफ़ॉर्म नोट: आगंतुक मलयालम, अंग्रेज़ी, हिंदी, अरबी (RTL), फ़्रेंच, स्पैनिश, जर्मन, चीनी, जापानी और पुर्तगाली के बीच स्विच कर सकते हैं, और उनकी पसंद स्थानीय रूप से सहेजी जाती है।',
    },
    ar: {
      title: 'واجهة بعشر لغات مع تخطيط عربي من اليمين إلى اليسار',
      summary:
        'ملاحظة تجريبية حول المنصة: يمكن للزوار التبديل بين المالايالامية والإنجليزية والهندية والعربية (من اليمين إلى اليسار RTL) والفرنسية والإسبانية والألمانية والصينية واليابانية والبرتغالية، مع حفظ تفضيلهم محليًا.',
    },
    fr: {
      title: 'Interface en dix langues avec mise en page arabe de droite à gauche',
      summary:
        'Note d’exemple sur la plateforme : les visiteurs peuvent passer du malayalam à l’anglais, l’hindi, l’arabe (RTL), le français, l’espagnol, l’allemand, le chinois, le japonais et le portugais, et leur préférence est mémorisée localement.',
    },
    es: {
      title: 'Interfaz en diez idiomas con diseño árabe de derecha a izquierda',
      summary:
        'Nota de ejemplo de la plataforma: los visitantes pueden cambiar entre malayalam, inglés, hindi, árabe (RTL), francés, español, alemán, chino, japonés y portugués, y su preferencia se guarda localmente.',
    },
    de: {
      title: 'Zehnsprachige Oberfläche mit rechtsläufigem arabischem Layout',
      summary:
        'Beispiel-Plattformhinweis: Besucher können zwischen Malayalam, Englisch, Hindi, Arabisch (RTL), Französisch, Spanisch, Deutsch, Chinesisch, Japanisch und Portugiesisch wechseln, wobei ihre Auswahl lokal gespeichert wird.',
    },
    zh: {
      title: '支持阿拉伯语从右到左布局的十种语言界面',
      summary:
        '示例平台说明：访客可以在马拉雅拉姆语、英语、印地语、阿拉伯语（RTL）、法语、西班牙语、德语、中文、日语和葡萄牙语之间切换，偏好设置将保存在本地。',
    },
    ja: {
      title: 'アラビア語の右から左へのレイアウトに対応した10言語インターフェース',
      summary:
        'サンプルのプラットフォーム案内：訪問者はマラヤーラム語、英語、ヒンディー語、アラビア語（RTL）、フランス語、スペイン語、ドイツ語、中国語、日本語、ポルトガル語を切り替えられ、選択内容はローカルに記憶されます。',
    },
    pt: {
      title: 'Interface em dez idiomas com layout árabe da direita para a esquerda',
      summary:
        'Nota de exemplo da plataforma: os visitantes podem alternar entre malaiala, inglês, hindi, árabe (RTL), francês, espanhol, alemão, chinês, japonês e português, com sua preferência salva localmente.',
    },
    ru: {
      title: 'Интерфейс на десяти языках с арабской вёрсткой справа налево',
      summary:
        'Пример заметки о платформе: посетители могут переключаться между малаялам, английским, хинди, арабским (RTL), французским, испанским, немецким, китайским, японским и португальским языками, а выбранный язык сохраняется локально.',
    },
    ta: {
      title: 'வலமிருந்து இடமாக அமையும் அரபு அமைப்புடன் கூடிய பத்து-மொழி இடைமுகம்',
      summary:
        'மாதிரி தளக் குறிப்பு: பார்வையாளர்கள் மலையாளம், ஆங்கிலம், இந்தி, அரபு (RTL), பிரெஞ்சு, ஸ்பானிஷ், ஜெர்மன், சீனம், ஜப்பானியம் மற்றும் போர்த்துகீசியம் ஆகிய மொழிகளுக்கு இடையே மாறலாம்; அவர்களின் விருப்பம் உள்ளூரில் நினைவில் கொள்ளப்படும்.',
    },
    te: {
      title: 'కుడి నుండి ఎడమకు ఉండే అరబిక్ లేఅవుట్‌తో పది భాషల ఇంటర్‌ఫేస్',
      summary:
        'నమూనా ప్లాట్‌ఫారమ్ గమనిక: సందర్శకులు మలయాళం, ఇంగ్లీష్, హిందీ, అరబిక్ (RTL), ఫ్రెంచ్, స్పానిష్, జర్మన్, చైనీస్, జపనీస్ మరియు పోర్చుగీస్ మధ్య మారవచ్చు మరియు వారి ఎంపిక స్థానికంగా గుర్తుంచుకోబడుతుంది.',
    },
    kn: {
      title: 'ಬಲದಿಂದ ಎಡಕ್ಕೆ ಇರುವ ಅರೇಬಿಕ್ ವಿನ್ಯಾಸದೊಂದಿಗೆ ಹತ್ತು ಭಾಷೆಗಳ ಇಂಟರ್ಫೇಸ್',
      summary:
        'ಮಾದರಿ ವೇದಿಕೆ ಟಿಪ್ಪಣಿ: ಸಂದರ್ಶಕರು ಮಲಯಾಳಂ, ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ಅರೇಬಿಕ್ (RTL), ಫ್ರೆಂಚ್, ಸ್ಪ್ಯಾನಿಷ್, ಜರ್ಮನ್, ಚೀನೀ, ಜಪಾನೀಸ್ ಮತ್ತು ಪೋರ್ಚುಗೀಸ್ ನಡುವೆ ಬದಲಾಯಿಸಬಹುದು ಮತ್ತು ಅವರ ಆಯ್ಕೆ ಸ್ಥಳೀಯವಾಗಿ ನೆನಪಿನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.',
    },
    bn: {
      title: 'ডান-থেকে-বাম আরবি লেআউটসহ দশ-ভাষার ইন্টারফেস',
      summary:
        'নমুনা প্ল্যাটফর্ম নোট: দর্শকরা মালায়ালম, ইংরেজি, হিন্দি, আরবি (RTL), ফরাসি, স্প্যানিশ, জার্মান, চীনা, জাপানি এবং পর্তুগিজের মধ্যে পরিবর্তন করতে পারবেন এবং তাঁদের পছন্দ স্থানীয়ভাবে সংরক্ষিত থাকবে।',
    },
    id: {
      title: 'Antarmuka sepuluh bahasa dengan tata letak Arab kanan-ke-kiri',
      summary:
        'Catatan contoh platform: pengunjung dapat beralih antara bahasa Malayalam, Inggris, Hindi, Arab (RTL), Prancis, Spanyol, Jerman, Mandarin, Jepang, dan Portugis, dengan preferensi yang disimpan secara lokal.',
    },
    ko: {
      title: '오른쪽에서 왼쪽으로 읽는 아랍어 레이아웃을 지원하는 10개 언어 인터페이스',
      summary:
        '샘플 플랫폼 안내: 방문자는 말라얄람어, 영어, 힌디어, 아랍어(RTL), 프랑스어, 스페인어, 독일어, 중국어, 일본어, 포르투갈어 간에 전환할 수 있으며 선택한 설정은 로컬에 저장됩니다.',
    },
    tr: {
      title: 'Sağdan sola Arapça düzenine sahip on dilli arayüz',
      summary:
        'Örnek platform notu: Ziyaretçiler Malayalamca, İngilizce, Hintçe, Arapça (RTL), Fransızca, İspanyolca, Almanca, Çince, Japonca ve Portekizce arasında geçiş yapabilir ve tercihleri yerel olarak hatırlanır.',
    },
    vi: {
      title: 'Giao diện mười ngôn ngữ hỗ trợ bố cục tiếng Ả Rập từ phải sang trái',
      summary:
        'Ghi chú nền tảng mẫu: Khách truy cập có thể chuyển đổi giữa tiếng Malayalam, tiếng Anh, tiếng Hindi, tiếng Ả Rập (RTL), tiếng Pháp, tiếng Tây Ban Nha, tiếng Đức, tiếng Trung, tiếng Nhật và tiếng Bồ Đào Nha; tùy chọn sẽ được lưu cục bộ.',
    },
    th: {
      title: 'อินเทอร์เฟซสิบภาษาพร้อมการจัดวางภาษาอาหรับจากขวาไปซ้าย',
      summary:
        'หมายเหตุแพลตฟอร์มตัวอย่าง: ผู้เข้าชมสามารถสลับระหว่างภาษามาลายาลัม อังกฤษ ฮินดี อาหรับ (RTL) ฝรั่งเศส สเปน เยอรมัน จีน ญี่ปุ่น และโปรตุเกส โดยระบบจะจดจำภาษาที่เลือกไว้ในเครื่อง',
    },
  },
};

export function getLocalizedUpdate(entry: UpdateEntry, language: LanguageCode): LocalizedUpdateText {
  const byId = UPDATE_TRANSLATIONS[entry.id];
  if (!byId) {
    return { title: entry.title, summary: entry.summary };
  }
  const target = byId[language];
  const baseEn = byId.en;
  if (!target) {
    return { title: entry.title, summary: entry.summary };
  }
  // Translate unmodified seeded announcements while respecting any custom edits made by Admin.
  return {
    title: entry.title === baseEn.title ? target.title : entry.title,
    summary: entry.summary === baseEn.summary ? target.summary : entry.summary,
  };
}
