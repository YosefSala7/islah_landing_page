export const siteConfig = {
  name: "Islah",
  nameArabic: "إصلاح",
  tagline: "تطبيق إسلامي شامل لحياة روحية أفضل",
  taglineEn: "A comprehensive Islamic app for a better spiritual life",
  description:
    "إصلاح هو تطبيقك الإسلامي الشامل — قرآن كريم، أذكار يومية، أوقات الصلاة، قبلة، وأكثر. رحلتك الروحية تبدأ هنا.",
  url: "https://islah-app.com",
  appStoreUrl: "#",
  googlePlayUrl: "#",
  social: {
    twitter: "#",
    instagram: "#",
    facebook: "#",
    youtube: "#",
  },
};

export const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "المميزات", href: "#features" },
  { label: "التطبيق", href: "#app-preview" },
  { label: "التقييمات", href: "#testimonials" },
  { label: "الأسئلة الشائعة", href: "#faq" },
  { label: "تحميل", href: "#download" },
];

export const stats = [
  { value: "500K+", label: "مستخدم نشط" },
  { value: "4.9★", label: "تقييم المتجر" },
  { value: "50+", label: "ميزة متاحة" },
  { value: "100+", label: "دولة حول العالم" },
];

export const features = [
  {
    id: "quran",
    icon: "BookOpen",
    title: "القرآن الكريم",
    description:
      "اقرأ واستمع إلى القرآن الكريم بجودة صوتية عالية مع تفسير شامل وترجمة بأكثر من 50 لغة",
    color: "emerald",
    gradient: "from-emerald-500/20 to-emerald-700/10",
    accentColor: "#10b981",
  },
  {
    id: "prayer",
    icon: "Clock",
    title: "أوقات الصلاة",
    description:
      "احصل على أوقات صلاة دقيقة بناءً على موقعك مع تنبيهات قابلة للتخصيص وتتبع صلواتك اليومية",
    color: "gold",
    gradient: "from-gold-500/20 to-gold-700/10",
    accentColor: "#d4a017",
  },
  {
    id: "qibla",
    icon: "Compass",
    title: "اتجاه القبلة",
    description:
      "تحديد اتجاه القبلة بدقة متناهية باستخدام GPS والبوصلة الذكية في أي مكان حول العالم",
    color: "blue",
    gradient: "from-blue-500/20 to-blue-700/10",
    accentColor: "#3b82f6",
  },
  {
    id: "adhkar",
    icon: "Heart",
    title: "الأذكار اليومية",
    description:
      "مجموعة شاملة من الأذكار والأدعية لصباحك ومسائك مع عداد تسبيح ذكي وتذكيرات منتظمة",
    color: "rose",
    gradient: "from-rose-500/20 to-rose-700/10",
    accentColor: "#f43f5e",
  },
  {
    id: "hijri",
    icon: "Calendar",
    title: "التقويم الهجري",
    description:
      "تقويم هجري دقيق مع تواريخ الأحداث الإسلامية المهمة وتذكيرات بالمناسبات الدينية",
    color: "purple",
    gradient: "from-purple-500/20 to-purple-700/10",
    accentColor: "#a855f7",
  },
  {
    id: "tafsir",
    icon: "Search",
    title: "التفسير والأحاديث",
    description:
      "مكتبة شاملة للتفاسير والأحاديث النبوية الشريفة مع محرك بحث متقدم وإمكانية الحفظ والمشاركة",
    color: "amber",
    gradient: "from-amber-500/20 to-amber-700/10",
    accentColor: "#f59e0b",
  },
];

export const testimonials = [
  {
    name: "أحمد محمد",
    location: "القاهرة، مصر",
    rating: 5,
    text: "تطبيق إصلاح غيّر حياتي الروحية تماماً. الأذكار اليومية والتنبيهات ساعدتني على الانتظام في عبادتي. أنصح به كل مسلم.",
    avatar: "/images/avatar1.png",
  },
  {
    name: "فاطمة العلي",
    location: "الرياض، السعودية",
    rating: 5,
    text: "واجهة رائعة وسهلة الاستخدام. قراءة القرآن أصبحت تجربة ممتعة مع الخطوط الجميلة وأصوات القراء المختلفة.",
    avatar: "/images/avatar2.png",
  },
  {
    name: "يوسف إبراهيم",
    location: "دبي، الإمارات",
    rating: 5,
    text: "أفضل تطبيق إسلامي جربته. دقة أوقات الصلاة وميزة القبلة رائعة جداً حتى عندما أسافر في الخارج.",
    avatar: "/images/avatar3.png",
  },
  {
    name: "مريم حسن",
    location: "إسطنبول، تركيا",
    rating: 5,
    text: "التصميم جميل جداً والتطبيق خفيف وسريع. مكتبة الأحاديث والتفاسير وفرت علي الكثير من الوقت.",
    avatar: "/images/avatar4.png",
  },
];

export const faqItems = [
  {
    question: "هل التطبيق مجاني؟",
    answer:
      "نعم، التطبيق مجاني بالكامل مع جميع الميزات الأساسية. نقدم أيضاً اشتراكاً مميزاً يوفر محتوى إضافياً وميزات متقدمة.",
  },
  {
    question: "هل يعمل التطبيق بدون إنترنت؟",
    answer:
      "نعم، يمكنك استخدام معظم ميزات التطبيق بدون اتصال بالإنترنت بعد تحميل المحتوى. القرآن الكريم والأذكار وأوقات الصلاة تعمل أوفلاين.",
  },
  {
    question: "على أي أجهزة يعمل التطبيق؟",
    answer:
      "التطبيق متاح لأجهزة iOS (iPhone وiPad) وأندرويد. يتطلب iOS 14 أو أحدث وأندرويد 8 أو أحدث.",
  },
  {
    question: "كيف يتم تحديد أوقات الصلاة؟",
    answer:
      "نستخدم GPS لتحديد موقعك بدقة ونطبق أشهر حسابات الهيئات الإسلامية (أم القرى، مسلم وورلد ليغ، ISNA وغيرها) التي يمكنك اختيارها.",
  },
  {
    question: "هل يدعم التطبيق لغات متعددة؟",
    answer:
      "يدعم التطبيق العربية والإنجليزية وأكثر من 20 لغة أخرى. كما تتوفر ترجمات للقرآن بأكثر من 50 لغة.",
  },
];

export const appScreenshots = [
  { id: 1, src: "/images/screen1.png", alt: "شاشة القرآن الكريم" },
  { id: 2, src: "/images/screen2.png", alt: "شاشة أوقات الصلاة" },
  { id: 3, src: "/images/screen3.png", alt: "شاشة الأذكار" },
  { id: 4, src: "/images/screen4.png", alt: "شاشة القبلة" },
  { id: 5, src: "/images/screen5.png", alt: "شاشة التقويم" },
];

export const theme = {
  primaryGreen: "#1a6b47",
  darkGreen: "#0d3d28",
  gold: "#c9a227",
  lightGold: "#e8c867",
  cream: "#f8f4e8",
  dark: "#0a1f14",
};
