export type PageId = 'home' | 'apps' | 'impact' | 'cities' | 'services' | 'about' | 'request';

export type LanguageCode = 'EN' | 'SO' | 'AM' | 'AR';

export interface AppItem {
  name: string;
  category: 'FinTech' | 'Logistics' | 'HealthTech' | 'Civic' | 'EdTech';
  users: string;
  city: string;
  stack: string;
  description: string;
  impact: string;
}

export interface FeaturedApp {
  id: string;
  name: string;
  category: string;
  metric: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  relatedAppName: string;
}

export interface CityNode {
  id: string;
  name: string;
  lat: number;
  lon: number;
  hub: boolean;
  statusLabel: string;
  tag: string;
  shortDesc: string;
  fullDesc: string;
  mapLeft?: string;
  mapTop?: string;
  nodeColor?: 'tertiary' | 'primary' | 'secondary';
}

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; fullName: string }[] = [
  { code: 'EN', label: 'EN', fullName: 'EN — English' },
  { code: 'SO', label: 'SO', fullName: 'SO — Somali' },
  { code: 'AM', label: 'AM', fullName: 'AM — Amharic' },
  { code: 'AR', label: 'AR', fullName: 'AR — Arabic' },
];

export const TRANSLATIONS: Record<
  LanguageCode,
  {
    nav: Record<PageId, string>;
    home: {
      eyebrow: string;
      headlineLead: string;
      headlineAccent: string;
      subtitle: string;
      exploreCta: string;
      requestCta: string;
      counters: {
        problems: string;
        users: string;
        apps: string;
        cities: string;
      };
      featuredEyebrow: string;
      featuredTitle: string;
    };
    apps: {
      eyebrow: string;
      headlineLead: string;
      headlineAccent: string;
      subtitle: string;
      platformsLabel: string;
      usersLabel: string;
      viewDetails: string;
      requestSimilar: string;
    };
    impact: {
      eyebrow: string;
      headlineLead: string;
      headlineAccent: string;
      headlineEnd: string;
      subtitle: string;
      ctaTitle: string;
      ctaDesc: string;
    };
    cities: {
      eyebrow: string;
      headlineLead: string;
      headlineAccent: string;
      headlineEnd: string;
      subtitle: string;
      workedIn: string;
      nowServing: string;
    };
    services: {
      eyebrow: string;
      headlineLead: string;
      headlineAccent: string;
      headlineEnd: string;
      subtitle: string;
      exploreBtn: string;
      ctaTitle: string;
    };
    about: {
      eyebrow: string;
      headline: string;
      subtitle: string;
      explorePhilosophy: string;
      meetStudio: string;
    };
    request: {
      eyebrow: string;
      headlineLead: string;
      headlineAccent: string;
      subtitle: string;
      sendBtn: string;
      ndaNote: string;
    };
    footer: {
      copyright: string;
    };
  }
> = {
  EN: {
    nav: {
      home: 'Home',
      apps: 'Apps',
      impact: 'Impact',
      cities: 'Cities',
      services: 'Services',
      about: 'About',
      request: 'Request Your App',
    },
    home: {
      eyebrow: 'Horn of Africa · Digital Craftsmanship',
      headlineLead: "We don't just write code.",
      headlineAccent: 'We engineer change.',
      subtitle: 'Apps born in the Horn of Africa, built to solve real problems.',
      exploreCta: 'Explore Featured Apps',
      requestCta: 'Request Your App',
      counters: {
        problems: 'Problems Solved',
        users: 'Active Users',
        apps: 'Live Apps',
        cities: 'Cities',
      },
      featuredEyebrow: 'Featured Ecosystem',
      featuredTitle: 'Engineered for Real-World Impact',
    },
    apps: {
      eyebrow: 'Horn of Africa Digital Portfolio',
      headlineLead: 'Engineered for',
      headlineAccent: 'Scale & Sovereignty',
      subtitle:
        'Explore 11 production-grade applications crafted by VX Digital Design across Mogadishu, Addis Ababa, Nairobi, and Hargeisa—powering finance, logistics, healthcare, civic infrastructure, and education.',
      platformsLabel: 'Live Platforms',
      usersLabel: 'Active Users',
      viewDetails: 'View Details',
      requestSimilar: 'Request Similar Build',
    },
    impact: {
      eyebrow: 'HORN OF AFRICA TELEMETRY',
      headlineLead: 'Architectural',
      headlineAccent: 'Impact',
      headlineEnd: 'at Scale.',
      subtitle:
        'Engineering resilient, ultra-luxury digital infrastructure for visionary founders and enterprises across Mogadishu, Addis Ababa, Nairobi, Djibouti, and Hargeisa.',
      ctaTitle: 'Ready to architect your next digital flagship?',
      ctaDesc: 'Join the founders and institutions transforming industries across the Horn of Africa.',
    },
    cities: {
      eyebrow: 'HORN OF AFRICA NETWORK',
      headlineLead: 'Digital Craft,',
      headlineAccent: 'Rooted',
      headlineEnd: 'Across Borders.',
      subtitle:
        'From our foundational studios to emerging commercial corridors, VX Digital Design engineers sovereign-grade mobile and web platforms across 11 key cities.',
      workedIn: 'Worked In',
      nowServing: 'Now Serving',
    },
    services: {
      eyebrow: 'ARCHITECTURAL DIGITAL CRAFTSMANSHIP',
      headlineLead: 'Engineering',
      headlineAccent: 'flagship',
      headlineEnd: 'digital ecosystems.',
      subtitle:
        'From bespoke product design to resilient cloud infrastructure, we partner with visionary founders and global enterprises to build software that commands attention.',
      exploreBtn: 'Explore Capabilities',
      ctaTitle: 'Have an ambitious product in mind?',
    },
    about: {
      eyebrow: 'OUR STORY',
      headline: 'Apps born in the Horn of Africa, built to solve real problems.',
      subtitle:
        'VX Digital Design is an avant-garde digital product studio rooted in Addis Ababa, Mogadishu, and Nairobi. We partner with visionary founders and global enterprises to architect resilient, luxury-grade software engineered for real-world impact.',
      explorePhilosophy: 'Explore Our Philosophy',
      meetStudio: 'Meet the Studio',
    },
    request: {
      eyebrow: 'Bespoke Studio Intake',
      headlineLead: 'Commission Your',
      headlineAccent: 'Digital Flagship',
      subtitle:
        'From architectural concept to global deployment. Share your vision with our Horn of Africa engineering & design studio for a tailored technical blueprint.',
      sendBtn: 'Send Request',
      ndaNote: 'Protected by strict NDA upon submission.',
    },
    footer: {
      copyright: '© 2025 VX Digital Design. Crafted in the Horn of Africa.',
    },
  },
  SO: {
    nav: {
      home: 'Bogga Hore',
      apps: 'Barnaamijyada',
      impact: 'Saameynta',
      cities: 'Magaalooyinka',
      services: 'Adeegyada',
      about: 'Nagu Saabsan',
      request: 'Codso App-kaaga',
    },
    home: {
      eyebrow: 'Geeska Afrika · Farsamo Dijitaal ah',
      headlineLead: 'Koodh kaliya ma qorno.',
      headlineAccent: 'Waxaan dhisnaa isbeddel.',
      subtitle: 'Barnaamijyo ku dhashay Geeska Afrika, loo dhisay xallinta dhibaatooyinka dhabta ah.',
      exploreCta: 'Sahami Barnaamijyada',
      requestCta: 'Codso App-kaaga',
      counters: {
        problems: 'Dhibaato La Xalliyay',
        users: 'Isticmaalayaasha Firfircoon',
        apps: 'Barnaamijyo Shaqeeya',
        cities: 'Magaalooyinka',
      },
      featuredEyebrow: 'Nidaamka La Soo Xulay',
      featuredTitle: 'Loogu Naqshadeeyay Saameyn Dhab ah',
    },
    apps: {
      eyebrow: 'Faylka Dijitaalka Geeska Afrika',
      headlineLead: 'Loogu Naqshadeeyay',
      headlineAccent: 'Baaxad & Madax-bannaani',
      subtitle:
        'Sahami 11 barnaamij oo heer caalami ah oo ay VX Digital Design ka dhistay Muqdisho, Addis Ababa, Nairobi, iyo Hargeysa.',
      platformsLabel: 'Barnaamijyo Shaqeeya',
      usersLabel: 'Isticmaalayaasha',
      viewDetails: 'Eeg Faahfaahinta',
      requestSimilar: 'Codso Dhisme La Mid ah',
    },
    impact: {
      eyebrow: 'XOGTA GEESKA AFRIKA',
      headlineLead: 'Saameyn',
      headlineAccent: 'Naqshadeed',
      headlineEnd: 'oo Baaxad Leh.',
      subtitle:
        'Waxaan dhisnaa kaabayaal dijitaal ah oo adkeysi leh oo loogu talagalay aasaasayaasha iyo hay’adaha Geeska Afrika.',
      ctaTitle: 'Diyaar ma u tahay inaad dhisto barnaamijkaaga xiga?',
      ctaDesc: 'Ku biir ganacsiyada iyo hay’adaha wax ka beddelaya warshadaha Geeska Afrika.',
    },
    cities: {
      eyebrow: 'SHABAKADDA GEESKA AFRIKA',
      headlineLead: 'Farsamo Dijitaal ah,',
      headlineAccent: 'Xididdo Leh',
      headlineEnd: 'Xuduudaha Gudahooda.',
      subtitle:
        'Laga bilaabo istuudiyayaasheenna aasaasiga ah ilaa marinnada ganacsiga, VX Digital Design waxay ka shaqeysaa 11 magaalo.',
      workedIn: 'Ka Shaqaynay',
      nowServing: 'Hadda U Adeegnaa',
    },
    services: {
      eyebrow: 'FARSAMO DIJITAAL AH OO SARE',
      headlineLead: 'Naqshadeynta',
      headlineAccent: 'nidaamyada',
      headlineEnd: 'dijitaalka ee ugu sarreeya.',
      subtitle:
        'Laga bilaabo naqshadda alaabta ilaa kaabayaasha daruuraha, waxaan dhisnaa barnaamijyo tayo sare leh.',
      exploreBtn: 'Sahami Awoodaha',
      ctaTitle: 'Ma haysaa fikrad barnaamij oo hammi leh?',
    },
    about: {
      eyebrow: 'SHEEKADEENNA',
      headline: 'Barnaamijyo ku dhashay Geeska Afrika, loo dhisay xallinta dhibaatooyinka dhabta ah.',
      subtitle:
        'VX Digital Design waa istuudiyo farsamo dijitaal ah oo ku saleysan Addis Ababa, Muqdisho, iyo Nairobi, kaas oo dhisa barnaamijyo adkeysi leh.',
      explorePhilosophy: 'Sahami Falsafaddeenna',
      meetStudio: 'La Kulmi Istuudiyaha',
    },
    request: {
      eyebrow: 'Qabashada Codsiyada Gaarka ah',
      headlineLead: 'Dalbo',
      headlineAccent: 'Barnaamijkaaga Dijitaalka',
      subtitle:
        'Laga bilaabo fikradda ilaa daahfurka caalamiga ah. Nala wadaag aragtidaada si aan kuu diyaarino qorshe farsamo.',
      sendBtn: 'Dir Codsiga',
      ndaNote: 'Waxaa lagu ilaaliyaa heshiis qarsoodi ah (NDA).',
    },
    footer: {
      copyright: '© 2025 VX Digital Design. Lagu farsameeyay Geeska Afrika.',
    },
  },
  AM: {
    nav: {
      home: 'መነሻ',
      apps: 'መተግበሪያዎች',
      impact: 'ተጽዕኖ',
      cities: 'ከተሞች',
      services: 'አገልግሎቶች',
      about: 'ስለ እኛ',
      request: 'መተግበሪያ ይጠይቁ',
    },
    home: {
      eyebrow: 'የአፍሪካ ቀንድ · ዲጂታል ጥበብ',
      headlineLead: 'ኮድ ብቻ አንጽፍም።',
      headlineAccent: 'ለውጥን እንገነባለን።',
      subtitle: 'በአፍሪካ ቀንድ የተወለዱ፣ እውነተኛ ችግሮችን ለመፍታት የተገነቡ መተግበሪያዎች።',
      exploreCta: 'ተመራጭ መተግበሪያዎችን ይመልከቱ',
      requestCta: 'መተግበሪያ ይጠይቁ',
      counters: {
        problems: 'የተፈቱ ችግሮች',
        users: 'ንቁ ተጠቃሚዎች',
        apps: 'በስራ ላይ ያሉ መተግበሪያዎች',
        cities: 'ከተሞች',
      },
      featuredEyebrow: 'ተመራጭ ስነ-ምህዳር',
      featuredTitle: 'ለእውነተኛ ተጽዕኖ የተገነባ',
    },
    apps: {
      eyebrow: 'የአፍሪካ ቀንድ ዲጂታል ፖርትፎሊዮ',
      headlineLead: 'ለስፋት እና',
      headlineAccent: 'ሉዓላዊነት የተገነባ',
      subtitle:
        'በሞቃዲሾ፣ አዲስ አበባ፣ ናይሮቢ እና ሃርጌሳ በVX Digital Design የተገነቡ 11 የላቁ መተግበሪያዎችን ይመልከቱ።',
      platformsLabel: 'ንቁ መተግበሪያዎች',
      usersLabel: 'ንቁ ተጠቃሚዎች',
      viewDetails: 'ዝርዝር ይመልከቱ',
      requestSimilar: 'ተመሳሳይ ይጠይቁ',
    },
    impact: {
      eyebrow: 'የአፍሪካ ቀንድ ቴሌሜትሪ',
      headlineLead: 'መዋቅራዊ',
      headlineAccent: 'ተጽዕኖ',
      headlineEnd: 'በሰፊው።',
      subtitle:
        'በሞቃዲሾ፣ አዲስ አበባ፣ ናይሮቢ፣ ጂቡቲ እና ሃርጌሳ ለሚገኙ ባለራዕይ መስራቾች ጠንካራ ዲጂታል መሠረተ ልማት እንገነባለን።',
      ctaTitle: 'ቀጣዩን ዲጂታል ፕላትፎርም ለመገንባት ዝግጁ ነዎት?',
      ctaDesc: 'በአፍሪካ ቀንድ ኢንዱስትሪዎችን የሚቀይሩ መስራቾችን እና ተቋማትን ይቀላቀሉ።',
    },
    cities: {
      eyebrow: 'የአፍሪካ ቀንድ መረብ',
      headlineLead: 'ዲጂታል ጥበብ፣',
      headlineAccent: 'ስር የሰደደ',
      headlineEnd: 'በድንበሮች ውስጥ።',
      subtitle:
        'ከመሠረታዊ ስቱዲዮዎቻችን እስከ አዳዲስ የንግድ ኮሪደሮች ድረስ VX Digital Design በ11 ቁልፍ ከተሞች ውስጥ ይሰራል።',
      workedIn: 'የሰራንባቸው',
      nowServing: 'አሁን የምናገለግላቸው',
    },
    services: {
      eyebrow: 'የላቀ ዲጂታል ጥበብ',
      headlineLead: 'የላቁ',
      headlineAccent: 'ዲጂታል',
      headlineEnd: 'ስነ-ምህዳሮችን መገንባት።',
      subtitle:
        'ከልዩ የምርት ዲዛይን እስከ አስተማማኝ የክላውድ መሠረተ ልማት ድረስ ትኩረት የሚስቡ ሶፍትዌሮችን እንገነባለን።',
      exploreBtn: 'ችሎታዎችን ይመልከቱ',
      ctaTitle: 'ታላቅ የምርት ሀሳብ አለዎት?',
    },
    about: {
      eyebrow: 'ታሪካችን',
      headline: 'በአፍሪካ ቀንድ የተወለዱ፣ እውነተኛ ችግሮችን ለመፍታት የተገነቡ መተግበሪያዎች።',
      subtitle:
        'VX Digital Design በአዲስ አበባ፣ ሞቃዲሾ እና ናይሮቢ የተመሰረተ ዘመናዊ የዲጂታል ምርት ስቱዲዮ ነው።',
      explorePhilosophy: 'ፍልስፍናችንን ይመልከቱ',
      meetStudio: 'ስቱዲዮውን ይተዋወቁ',
    },
    request: {
      eyebrow: 'ልዩ የስቱዲዮ ጥያቄ',
      headlineLead: 'የራስዎን',
      headlineAccent: 'ዲጂታል መተግበሪያ',
      subtitle:
        'ከሀሳብ እስከ ዓለም አቀፍ ስርጭት። ራዕይዎን ለአፍሪካ ቀንድ የምህንድስና እና ዲዛይን ስቱዲዮችን ያጋሩ።',
      sendBtn: 'ጥያቄ ላክ',
      ndaNote: 'ሲላክ በጥብቅ NDA የተጠበቀ ነው።',
    },
    footer: {
      copyright: '© 2025 VX Digital Design. በአፍሪካ ቀንድ የተሰራ።',
    },
  },
  AR: {
    nav: {
      home: 'الرئيسية',
      apps: 'التطبيقات',
      impact: 'الأثر',
      cities: 'المدن',
      services: 'الخدمات',
      about: 'من نحن',
      request: 'اطلب تطبيقك',
    },
    home: {
      eyebrow: 'القرن الأفريقي · إبداع رقمي',
      headlineLead: 'نحن لا نكتب الأكواد فحسب.',
      headlineAccent: 'نحن نهندس التغيير.',
      subtitle: 'تطبيقات وُلدت في القرن الأفريقي، وبُنيت لحل مشكلات واقعية.',
      exploreCta: 'استكشف التطبيقات المميزة',
      requestCta: 'اطلب تطبيقك',
      counters: {
        problems: 'مشكلة تم حلها',
        users: 'مستخدم نشط',
        apps: 'تطبيقات حية',
        cities: 'مدن',
      },
      featuredEyebrow: 'المنظومة المختارة',
      featuredTitle: 'مهندسة لأثر واقعي ملموس',
    },
    apps: {
      eyebrow: 'محفظة القرن الأفريقي الرقمية',
      headlineLead: 'مهندسة من أجل',
      headlineAccent: 'التوسع والسيادة',
      subtitle:
        'استكشف 11 تطبيقاً إنتاجياً طورتها VX Digital Design في مقديشو وأديس أبابا ونيروبي وهرجيسا في قطاعات التمويل واللوجستيات والصحة والتعليم.',
      platformsLabel: 'منصات حية',
      usersLabel: 'مستخدم نشط',
      viewDetails: 'عرض التفاصيل',
      requestSimilar: 'اطلب بناءً مشابهاً',
    },
    impact: {
      eyebrow: 'قياسات القرن الأفريقي',
      headlineLead: 'أثر',
      headlineAccent: 'معماري',
      headlineEnd: 'على نطاق واسع.',
      subtitle:
        'نهندس بنية تحتية رقمية مرنة وفائقة الجودة للمؤسسين والشركات في مقديشو وأديس أبابا ونيروبي وجيبوتي وهرجيسا.',
      ctaTitle: 'هل أنت مستعد لهندسة منصتك الرقمية القادمة؟',
      ctaDesc: 'انضم إلى المؤسسين والمؤسسات التي تقود التحول الرقمي في القرن الأفريقي.',
    },
    cities: {
      eyebrow: 'شبكة القرن الأفريقي',
      headlineLead: 'حرفية رقمية،',
      headlineAccent: 'متجذرة',
      headlineEnd: 'عبر الحدود.',
      subtitle:
        'من استوديوهاتنا التأسيسية إلى الممرات التجارية الصاعدة، تطور VX Digital Design منصات سيادية عبر 11 مدينة رئيسية.',
      workedIn: 'عملنا فيها',
      nowServing: 'نخدمها الآن',
    },
    services: {
      eyebrow: 'الحرفية الرقمية المعمارية',
      headlineLead: 'هندسة',
      headlineAccent: 'منظومات',
      headlineEnd: 'رقمية رائدة.',
      subtitle:
        'من تصميم المنتجات المخصص إلى البنية التحتية السحابية المرنة، نبني برمجيات تتصدر المشهد.',
      exploreBtn: 'استكشف القدرات',
      ctaTitle: 'هل لديك منتج طموح في ذهنك؟',
    },
    about: {
      eyebrow: 'قصتنا',
      headline: 'تطبيقات وُلدت في القرن الأفريقي، وبُنيت لحل مشكلات واقعية.',
      subtitle:
        'VX Digital Design استوديو منتجات رقمية طليعي متجذر في أديس أبابا ومقديشو ونيروبي، نصمم برمجيات فائقة الموثوقية لأثر حقيقي.',
      explorePhilosophy: 'استكشف فلسفتنا',
      meetStudio: 'تعرّف على الاستوديو',
    },
    request: {
      eyebrow: 'استقبال المشاريع المخصصة',
      headlineLead: 'اطلب بناء',
      headlineAccent: 'منصتك الرقمية',
      subtitle:
        'من التصور المعماري إلى الإطلاق العالمي. شاركنا رؤيتك للحصول على مخطط تقني مخصص من استوديو القرن الأفريقي.',
      sendBtn: 'إرسال الطلب',
      ndaNote: 'محمي باتفاقية عدم إفشاء صارمة فور الإرسال.',
    },
    footer: {
      copyright: '© 2025 VX Digital Design. صُنع بحرفية في القرن الأفريقي.',
    },
  },
};

export const FEATURED_APPS: FeaturedApp[] = [
  {
    id: 'sahalpay',
    name: 'SahalPay',
    category: 'Fintech',
    metric: '2,100+ Active Users',
    description:
      'Zero-friction mobile settlements connecting merchants and diaspora families across Mogadishu, Hargeisa, and Nairobi.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuATGjfSNg8jbS7nXYPFEepNYRjyJyWuGP0cj7wmre6iBWcJyJrkmvWh_U4uF1L5olLVVuexE8rW6xjeLja7GAkGvaQN9s_xaeOGcmfqN22ZzdbZDvT89cjgfRrt7mht5jaunuGHOupxl4I38IpODUXtF1CzQa3Al10eGnglhMhV7IZAFgCU5O9hTIgQ4aarafx254QMVvYMV0XExKl01k7zW_6x3P4e5LfnSNEDjq_y',
    imageAlt:
      'A sleek, futuristic mobile fintech interface floating over a deep obsidian dark-mode canvas, illuminated by glowing sapphire blue and electric violet light trails with subtle champagne-gold accents.',
    relatedAppName: 'SahanPay',
  },
  {
    id: 'daryeel-health',
    name: 'Daryeel Health',
    category: 'HealthTech',
    metric: '1,400+ Consultations',
    description:
      'On-demand multilingual tele-consultations and verified pharmacy dispatch for remote communities.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCFRB-XFHBkGXvKKFBKbMfvHAM3NxIVta3LYrMxBHmk-F-F-03HikiLzkUcTvXdU9P5QLTGvq_9NeLWQG32LW_XZbowXaFbxAl2OWlyyv1Fqtt4eP0trbqxlw9SKe1kBPBqhzhA4FIgBqL0S89vaEcKe7JSAleNET-aHs4em0yxNesmhkXUOnnGQUtCOejvL_wkDTO71otvpPgN3Lq_1Bry9i7_-yWHCe3mo_WVd02E',
    imageAlt:
      'A minimalist glassmorphic telemedicine dashboard displaying luminous biometric waveforms in cyan and sapphire blue against a velvety obsidian background.',
    relatedAppName: 'DawaCare',
  },
  {
    id: 'safar-logistics',
    name: 'Safar Logistics',
    category: 'Logistics',
    metric: '11 Cities Connected',
    description:
      'Real-time fleet telemetry and cold-chain tracking engineered for regional agricultural corridors.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAFBu0Nyt4eCF1V9Ba8C1umFiC0lTK_yQb7Fp_91-ODxfxguc8rGJ8-HQe-22Z50fTZ0_YiriPzQ31yFaLJnAFq_QsKZqdwfaOC4FXIzGwT26XlWFBMxUnuLg4Tn3PERVywexa0nQrhV85Yqs8NTp49uuTEt0rjhveGsxmFseqimjoJnPOEOfTHbwZbyPndo2Yu7mj_qh_syeoUjZlwtgklX3RF0qyP2Hcz3CIa3uzP',
    imageAlt:
      'An architectural 3D topographic map of the Horn of Africa rendered in deep obsidian with glowing electric violet and cyan supply-chain routes.',
    relatedAppName: 'BerberaFlow',
  },
  {
    id: 'waxbaro-ai',
    name: 'Waxbaro AI',
    category: 'EdTech',
    metric: '1,500+ Students',
    description:
      'Offline-first STEM & coding curriculum tailored in Somali, Amharic, Arabic, and English.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwT_eGNocsTEheCAuHpnu14rGUfe0KTt_qvGFJUzwGumCU76rR40J9MFOo0OP0nrM6o8Y879A9ZBly2N56RjsV9laGIISGL2rHHLRGG4hIuRVFwHa7yEosdFh-2IAaWq1ggpxUXqlGsMIoSDMdiUMYBjQijgegxmIaN4eX7tY-uC5dCfHkFmuiinGJKIdjp6JXW7B3cFuJVJgikolJL2kTT3B53SRj8sg51aWJ6177',
    imageAlt:
      'Abstract glassmorphic geometric prisms refracting sapphire blue, violet, and warm champagne-gold light in a dark studio space.',
    relatedAppName: 'AqoonHub',
  },
];

export const ALL_APPS: AppItem[] = [
  {
    name: 'SahanPay',
    category: 'FinTech',
    users: '4,800+ users',
    city: 'Mogadishu',
    stack: 'Flutter · Go · Stellar',
    description:
      'Cross-border mobile wallet and instant merchant settlement engine built for East African diaspora remittances.',
    impact:
      'Reduced remittance settlement latency from 48 hours to under 6 seconds across 140+ local merchants.',
  },
  {
    name: 'BerberaFlow',
    category: 'Logistics',
    users: '1,200+ users',
    city: 'Hargeisa & Berbera',
    stack: 'React Native · Rust · PostGIS',
    description:
      'Real-time port container tracking, customs clearance automation, and fleet dispatch along the Berbera corridor.',
    impact: 'Cut customs documentation turnaround by 38% for 60+ regional freight forwarders.',
  },
  {
    name: 'DawaCare',
    category: 'HealthTech',
    users: '3,400+ users',
    city: 'Addis Ababa',
    stack: 'Kotlin · FastAPI · FHIR',
    description:
      'Telemedicine triage and verified pharmacy inventory network connecting rural clinics with urban specialists.',
    impact:
      'Facilitated over 18,000 remote consultations with 99.4% prescription fulfillment accuracy.',
  },
  {
    name: 'QaranID',
    category: 'Civic',
    users: '6,100+ users',
    city: 'Mogadishu',
    stack: 'Swift · WebAuthn · Zero-Knowledge',
    description:
      'Privacy-preserving digital identity and verifiable credential wallet for municipal services and banking KYC.',
    impact: 'Streamlined citizen verification for 12 public agencies with offline-first QR attestation.',
  },
  {
    name: 'AqoonHub',
    category: 'EdTech',
    users: '2,950+ users',
    city: 'Garowe',
    stack: 'Next.js · WebRTC · IndexedDB',
    description:
      'Offline-capable STEM learning platform with interactive Somali and English coding labs for secondary schools.',
    impact:
      'Deployed across 28 partner schools, enabling 2,950+ students to complete hands-on software modules.',
  },
  {
    name: 'XawaalaX',
    category: 'FinTech',
    users: '1,900+ users',
    city: 'Djibouti City',
    stack: 'TypeScript · Elixir · PostgreSQL',
    description:
      'Treasury liquidity and FX hedging dashboard tailored for licensed money transfer operators in the Horn.',
    impact: 'Automated daily reconciliation across 9 currencies, eliminating manual ledger discrepancies.',
  },
  {
    name: 'JubaTrack',
    category: 'Logistics',
    users: '850+ users',
    city: 'Kismayo',
    stack: 'Flutter · MQTT · TimescaleDB',
    description:
      'Cold-chain IoT telemetry and agricultural produce routing from riverine farms to coastal export terminals.',
    impact: 'Reduced post-harvest spoilage by 27% for cooperative mango and sesame exporters.',
  },
  {
    name: 'NabadHealth',
    category: 'HealthTech',
    users: '1,450+ users',
    city: 'Baidoa',
    stack: 'React · Node.js · CouchDB',
    description:
      'Maternal health scheduling and immunization registry engineered for low-connectivity community health workers.',
    impact: 'Improved on-time vaccination follow-ups by 44% across 19 regional clinics.',
  },
  {
    name: 'Magaalo',
    category: 'Civic',
    users: '920+ users',
    city: 'Hargeisa',
    stack: 'Vue · Python · Mapbox',
    description:
      'Participatory urban infrastructure reporting and municipal work-order dispatch for water and solar grids.',
    impact: 'Resolved over 3,100 neighborhood utility tickets with transparent public SLA tracking.',
  },
  {
    name: 'Baraamij',
    category: 'EdTech',
    users: '780+ users',
    city: 'Nairobi',
    stack: 'SvelteKit · Supabase · Docker',
    description:
      'Cohort-based developer apprenticeship portal pairing Horn of Africa engineers with global mentorship.',
    impact: 'Graduated 780+ fellows with 74% placement into full-time software engineering roles.',
  },
  {
    name: 'HilaacGrid',
    category: 'Civic',
    users: '540+ users',
    city: 'Bosaso',
    stack: 'Go · InfluxDB · React',
    description:
      'Smart microgrid metering and pay-as-you-go solar billing platform for off-grid coastal communities.',
    impact: 'Powers 540+ commercial and residential solar nodes with automated mobile money top-ups.',
  },
];

export const CITIES: CityNode[] = [
  // Worked In (Gold)
  {
    id: 'hargeisa',
    name: 'Hargeisa',
    lat: 9.56,
    lon: 44.06,
    hub: true,
    statusLabel: 'WORKED IN · STUDIO HUB',
    tag: 'HQ',
    shortDesc: 'Core engineering & fintech architecture',
    fullDesc:
      'Primary engineering studio. Delivered mobile banking, telecom self-care, and enterprise ERP platforms.',
    mapLeft: '46%',
    mapTop: '38%',
    nodeColor: 'tertiary',
  },
  {
    id: 'mogadishu',
    name: 'Mogadishu',
    lat: 2.04,
    lon: 45.31,
    hub: true,
    statusLabel: 'WORKED IN · ENTERPRISE',
    tag: 'ACTIVE',
    shortDesc: 'High-throughput logistics & commerce',
    fullDesc:
      'High-scale commerce, on-demand delivery ecosystems, and real-time fleet tracking applications.',
    mapLeft: '62%',
    mapTop: '74%',
    nodeColor: 'tertiary',
  },
  {
    id: 'jigjiga',
    name: 'Jigjiga',
    lat: 9.35,
    lon: 42.8,
    hub: true,
    statusLabel: 'WORKED IN · REGIONAL',
    tag: 'ACTIVE',
    shortDesc: 'Cross-border civic & retail platforms',
    fullDesc:
      'Regional civic portals, multilingual retail marketplaces, and cross-border logistics tools.',
    mapLeft: '35%',
    mapTop: '44%',
    nodeColor: 'tertiary',
  },
  // Now Serving (Cyan/Violet)
  {
    id: 'berbera',
    name: 'Berbera',
    lat: 10.43,
    lon: 45.01,
    hub: false,
    statusLabel: 'NOW SERVING · MARITIME',
    tag: 'PORT',
    shortDesc: 'Port logistics & trade digitization',
    fullDesc: 'Maritime port digitization & customs clearance.',
    mapLeft: '52%',
    mapTop: '28%',
    nodeColor: 'primary',
  },
  {
    id: 'burco',
    name: 'Burco',
    lat: 9.52,
    lon: 45.53,
    hub: false,
    statusLabel: 'NOW SERVING · COMMERCE',
    tag: 'TRADE',
    shortDesc: 'Livestock trade & regional micro-finance apps',
    fullDesc: 'Livestock trade & regional micro-finance apps.',
    nodeColor: 'primary',
  },
  {
    id: 'borama',
    name: 'Borama',
    lat: 9.93,
    lon: 43.18,
    hub: false,
    statusLabel: 'NOW SERVING · ACADEMIC',
    tag: 'EDTECH',
    shortDesc: 'EdTech platforms & university campus systems',
    fullDesc: 'EdTech platforms & university campus systems.',
    nodeColor: 'primary',
  },
  {
    id: 'garowe',
    name: 'Garowe',
    lat: 8.4,
    lon: 48.48,
    hub: false,
    statusLabel: 'NOW SERVING · EXPANSION',
    tag: 'GOVTECH',
    shortDesc: 'GovTech & utility mobile suites',
    fullDesc: 'GovTech portals & smart utility billing.',
    mapLeft: '72%',
    mapTop: '44%',
    nodeColor: 'primary',
  },
  {
    id: 'bosaso',
    name: 'Bosaso',
    lat: 11.28,
    lon: 49.18,
    hub: false,
    statusLabel: 'NOW SERVING · COASTAL',
    tag: 'MARITIME',
    shortDesc: 'Maritime & remittance infrastructure',
    fullDesc: 'Coastal logistics & remittance infrastructure.',
    mapLeft: '78%',
    mapTop: '26%',
    nodeColor: 'primary',
  },
  {
    id: 'kismayo',
    name: 'Kismayo',
    lat: -0.35,
    lon: 42.54,
    hub: false,
    statusLabel: 'NOW SERVING · SOUTHERN',
    tag: 'AGRITECH',
    shortDesc: 'Agri-tech & port commerce apps',
    fullDesc: 'Agri-tech supply chains & port commerce.',
    mapLeft: '48%',
    mapTop: '85%',
    nodeColor: 'secondary',
  },
  {
    id: 'dire-dawa',
    name: 'Dire Dawa',
    lat: 9.6,
    lon: 41.86,
    hub: false,
    statusLabel: 'NOW SERVING · CORRIDOR',
    tag: 'RAIL',
    shortDesc: 'Rail & supply-chain telemetry',
    fullDesc: 'Industrial corridor & rail freight telemetry.',
    mapLeft: '28%',
    mapTop: '36%',
    nodeColor: 'secondary',
  },
  {
    id: 'addis-ababa',
    name: 'Addis Ababa',
    lat: 9.03,
    lon: 38.74,
    hub: false,
    statusLabel: 'NOW SERVING · ENTERPRISE',
    tag: 'SAAS',
    shortDesc: 'Pan-African SaaS & institutional systems',
    fullDesc: 'Enterprise SaaS & institutional fintech.',
    mapLeft: '18%',
    mapTop: '52%',
    nodeColor: 'primary',
  },
];

export const SERVICE_CAPABILITIES = [
  {
    num: '01',
    icon: 'design_services',
    title: 'Product & UI/UX Design',
    description:
      'High-contrast editorial interfaces, spatial design systems, and frictionless user journeys crafted for conversion and brand authority.',
    tags: ['Design Systems', 'Prototyping', 'UX Research'],
    spanClass: 'md:col-span-3 lg:col-span-6',
    glowClass: 'bg-primary-container/15',
  },
  {
    num: '02',
    icon: 'code_blocks',
    title: 'Full-Stack Mobile & Web Engineering',
    description:
      'Native iOS/Android apps, cross-platform Flutter & React Native builds, and ultra-fast web applications engineered with clean, modular architectures.',
    tags: ['iOS & Android', 'Next.js & TypeScript', 'GraphQL & REST'],
    spanClass: 'md:col-span-3 lg:col-span-6',
    glowClass: 'bg-secondary-container/15',
  },
  {
    num: '03',
    icon: 'neurology',
    title: 'AI & Automation Systems',
    description:
      'Custom LLM agents, intelligent workflow orchestration, and predictive analytics embedded directly into your core product.',
    tags: ['LLM Agents', 'RAG Pipelines'],
    spanClass: 'md:col-span-2 lg:col-span-4',
    glowClass: '',
  },
  {
    num: '04',
    icon: 'cloud_done',
    title: 'Cloud Infrastructure & Scale',
    description:
      'Zero-downtime Kubernetes clusters, multi-region edge delivery, and hardened security posture built for millions of concurrent users.',
    tags: ['AWS & GCP', 'CI/CD'],
    spanClass: 'md:col-span-2 lg:col-span-4',
    glowClass: '',
  },
  {
    num: '05',
    icon: 'view_in_ar',
    title: '3D Interactive Experiences',
    description:
      'WebGL shaders, real-time Three.js product configurators, and spatial storytelling that run smoothly at 60fps across devices.',
    tags: ['WebGL', 'Three.js'],
    spanClass: 'md:col-span-2 lg:col-span-4',
    glowClass: '',
  },
];

export const PROCESS_PHASES = [
  {
    phase: 'PHASE 01',
    title: 'Discovery & Architecture',
    description:
      'Technical scoping, market positioning, and system architecture blueprints aligned with your business KPIs.',
    color: 'tertiary' as const,
  },
  {
    phase: 'PHASE 02',
    title: 'Bespoke Design & Motion',
    description:
      'Interactive prototypes, custom design tokens, and micro-interaction choreography validated with real users.',
    color: 'primary' as const,
  },
  {
    phase: 'PHASE 03',
    title: 'Precision Engineering',
    description:
      'Full-stack implementation with automated testing, CI/CD pipelines, and weekly staging builds.',
    color: 'secondary' as const,
  },
  {
    phase: 'PHASE 04',
    title: 'Global Scale & Launch',
    description:
      'App Store & cloud deployment, observability dashboards, and continuous post-launch optimization.',
    color: 'tertiary' as const,
  },
];

export const ABOUT_STORY_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC9qVYq-gXJvhZZAW2Vh_gQXxmmG6OuEPBYh-98R8lcpcjSDvdbmNthPt57CAMdBeMC1rib7faZ2wtp7ihyBtaX7oLRTJJwgaFUjmxPHrYwlMzXVOgiRMbEhMCR0RWVhPAN9GuRLlJS0900rhjtaVhngOONjjh5NSIYnvELGCxZJpjBQ50pQ0kGISo1ncbR5Z1_IPbGis_ExDoVyV0jt8fWT4BsFNZh7KdXl42OW3R8';

export const ABOUT_PILLARS = [
  {
    num: '01 · MISSION',
    icon: 'rocket_launch',
    title: 'Our Mission',
    description:
      'To elevate East African digital craftsmanship onto the global stage by building sovereign, high-performance applications that solve foundational challenges in commerce, mobility, and civic infrastructure.',
    accent: 'primary' as const,
  },
  {
    num: '02 · ENGINEERING',
    icon: 'memory',
    title: 'Engineering Standards',
    description:
      'Zero-compromise architecture. We engineer offline-first, low-latency systems with strict type safety, automated resilience testing, and sub-second responsiveness across every device tier.',
    accent: 'secondary' as const,
  },
  {
    num: '03 · INNOVATION',
    icon: 'hub',
    title: 'Local-First Innovation',
    description:
      'Technology must respect its context. From multilingual interfaces in Somali, Amharic, Arabic, and English to bandwidth-conscious sync engines, we design for the realities of our cities.',
    accent: 'tertiary' as const,
  },
  {
    num: '04 · LEADERSHIP',
    icon: 'auto_awesome',
    title: 'Leadership Philosophy',
    description:
      'We lead through mentorship, radical ownership, and quiet authority. Every engineer and designer at VX Digital Design is empowered to think like a founder and craft like an artisan.',
    accent: 'primary' as const,
  },
];

export const STUDIO_VALUES = [
  {
    label: 'VALUE 01',
    accent: 'tertiary' as const,
    title: 'Obsessive Craftsmanship',
    description:
      'We sweat every micro-interaction, typographic curve, and API response time until the product feels effortless.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCt41oURUd7SiMea5b1gCMxfnvSTbPqgUkWsfBmpr5TbFpZMSOmlV8R5WfURSXWbEQrV849ITdWi5ZzCrQgMreBMbt9BFxyCFm1PuAAU6mnjcc0saMtGnjdUk2cJ18mtoo2hbM6n6awk224lPtH8pI4cdAJVeuQul4ihGpsbZ0iUb_O4PJArza4hRUOvLTBDJzLFibFD4SC9XyUrNhe-YX8Qu6CVmDM58bKSzddpch_',
    imageAlt:
      'A diverse team of East African software engineers and UI designers collaborating around a sleek dark glass table in a minimalist studio.',
  },
  {
    label: 'VALUE 02',
    accent: 'primary' as const,
    title: 'Sovereign Reliability',
    description:
      'Built to endure. Our systems are architected for high availability, data sovereignty, and seamless scale.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDH0xJaDBttus0KdNbBYk-hFTtkagOJc_Xv7r7CVD3dqtKxViU-rYv8toSYZQHTGhNjX6LsnpMsl-iXd2_ZdUsx8ce6jHyPND_1GsemVrWpf6gh609-9H4igaQ0W-95kKMMAJDxoKWbhOsYZaAO0u1MIFkNsedfGruwPrMpwAGBVVl0LMC6qmlyhpB3kysya-5yyfoY7b5i9xjbhO9Om6DQd2YFRc6PLF1jTcMRXV11',
    imageAlt:
      'Close-up editorial photograph of a dark obsidian workspace with dual monitors displaying architectural UI wireframes.',
  },
  {
    label: 'VALUE 03',
    accent: 'secondary' as const,
    title: 'Human-Centric Velocity',
    description:
      'We move fast without breaking trust—shipping meaningful iterations that empower real communities every week.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBjK7oOl_1oN5NXuJDJjvtqfuHJrKy8e9YGEVO5PCryxX_pBppyD15tkImzGXQ2WzE_y7Uzhg0f2VPHk9HBBVgkI9_4jmuDyhqn-fAdRfHPRHRYztkf2SkMbKxXBpBsAELxwrd2NC_XgjBoXHYXhuvca_zQzpv7i0d_R4hV7OOyRyCcTIBkw0MOBQ8HewnNoqbuEVxuK6NV5Jzr_q6hmCgfAMWKUnG2nmZwCM8SF7EM',
    imageAlt:
      'A visionary tech founder and lead architect in a modern lounge reviewing a glowing tablet interface.',
  },
  {
    label: 'VALUE 04',
    accent: 'tertiary' as const,
    title: 'Global Ambition',
    description:
      'Rooted in the Horn of Africa, engineered for the world. We set the benchmark for luxury-grade digital products.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAWU-D3SnvZnr_7GtOMVDmw0_-hWCyCmCQuVhTmDc6iRUyCAUetT6ZI6yDGJQRIAGxX7lJP0rlbv99bX84H0_jRWMEMX6xt5eEqah368gqIyrSKXDKRGIeO3Ed9FKTBQ4mKXcLUKWZ-Hxpj49tIXxZOxilqBZxqDAi7ttwK_FwEzSXNFm7qa5k_2C2Ev7SkyES60tFbSBHJFJJQ6hPyTKLrX0K-n7SFMX_UiE-v8XLo',
    imageAlt:
      'Panoramic night view of a modern East African metropolis skyline with glowing sapphire and gold architectural lights.',
  },
];

export const SECTOR_BREAKDOWN = [
  { label: 'FinTech', percent: 38, height: '85%', gradient: 'from-primary-container to-primary', highlight: true },
  { label: 'Logistics', percent: 26, height: '62%', gradient: 'from-secondary-container to-secondary', highlight: false },
  { label: 'AgriTech', percent: 18, height: '45%', gradient: 'from-tertiary-container to-tertiary', highlight: false },
  { label: 'Health', percent: 11, height: '30%', gradient: 'neutral', highlight: false },
  { label: 'Civic', percent: 7, height: '20%', gradient: 'neutral', highlight: false },
];

export const RELIABILITY_METRICS = [
  {
    label: 'SYSTEM UPTIME',
    value: '99.98%',
    width: '99.98%',
    gradient: 'from-primary to-tertiary',
    description: 'Multi-region failover architecture engineered for uninterrupted enterprise operations.',
  },
  {
    label: 'OFFLINE-FIRST SYNC',
    value: '100%',
    width: '100%',
    gradient: 'from-secondary to-tertiary',
    description: 'Zero-data-loss local caching designed for low-bandwidth corridors and mobile field teams.',
  },
  {
    label: 'AVG. RESPONSE LATENCY',
    value: '42ms',
    width: '92%',
    gradient: 'from-primary to-secondary',
    description: 'Edge-accelerated APIs delivering instant responsiveness across East African networks.',
  },
];
