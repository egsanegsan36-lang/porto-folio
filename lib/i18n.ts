export type Locale = 'fa' | 'en';

export const LOCALES: Locale[] = ['fa', 'en'];
export const DEFAULT_LOCALE: Locale = 'fa';

export function isLocale(value: string | undefined): value is Locale {
  return value === 'fa' || value === 'en';
}

export function dirOf(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'fa' ? 'rtl' : 'ltr';
}

/** Picks the right language field of a bilingual record. */
export function bi<T>(locale: Locale, fa: T, en: T): T {
  return locale === 'fa' ? fa : en;
}

/** Persian numerals where the locale calls for them. */
export function formatNumber(locale: Locale, value: number | string): string {
  const raw = String(value);
  if (locale !== 'fa') return raw;
  return raw.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export function alternateLocale(locale: Locale): Locale {
  return locale === 'fa' ? 'en' : 'fa';
}

export type Dict = typeof fa;

const fa = {
  meta: {
    home: {
      title: 'احسان راهرو — طراح وب و علاقه‌مند به فناوری',
      description:
        'احسان راهرو، دانشجوی علوم کامپیوتر و طراح وب. تبدیل کنجکاوی به تجربه‌های دیجیتال: طراحی وب، وردپرس، رابط کاربری و کاوش در هوش مصنوعی.',
    },
    projects: {
      title: 'نمونه‌کارها — احسان راهرو',
      description: 'گزیده‌ای از پروژه‌های طراحی وب، توسعه فرانت‌اند، وردپرس، رابط کاربری و کاوش‌های هوش مصنوعی.',
    },
    about: {
      title: 'درباره من — احسان راهرو',
      description: 'مسیر من در دنیای فناوری؛ از کنجکاوی کودکی تا طراحی و توسعه تجربه‌های دیجیتال.',
    },
    resume: {
      title: 'سوابق و مهارت‌ها — احسان راهرو',
      description: 'تحصیلات، مسیر یادگیری، مهارت‌ها و فرآیند کاری احسان راهرو.',
    },
    contact: {
      title: 'تماس — احسان راهرو',
      description: 'برای همکاری، پرسش یا گفتگو درباره ایده‌های تازه با من در تماس باشید.',
    },
  },
  nav: {
    home: 'خانه',
    about: 'درباره من',
    projects: 'نمونه‌کارها',
    skills: 'مهارت‌ها',
    resume: 'سوابق',
    contact: 'تماس',
  },
  ui: {
    menu: 'منو',
    close: 'بستن',
    theme: 'تغییر پوسته',
    language: 'تغییر زبان',
    backToTop: 'بازگشت به بالا',
    viewAll: 'همه نمونه‌کارها',
    demo: 'نمونه',
    skip: 'رفتن به محتوا',
    loading: 'در حال بارگذاری…',
    error: 'خطایی رخ داد. دوباره تلاش کنید.',
  },
  hero: {
    greeting: 'سلام، من احسان راهرو هستم.',
    ghost: 'PORTFOLIO',
    ghostFa: 'نمونه‌کارها',
    name: ['احسان', 'راهرو'],
    role: 'طراح وب و علاقه‌مند به فناوری',
    lead: 'تجربه‌های دیجیتال مدرن طراحی و توسعه می‌دهم، فناوری‌های جدید را کشف می‌کنم و ایده‌های خلاقانه را به محصولات کاربردی تبدیل می‌کنم.',
    status: 'آماده همکاری',
    explore: 'مشاهده نمونه‌کارها',
    cv: 'دانلود رزومه',
    since: 'از ۱۲ سالگی',
    sinceLabel: 'مسیر کاوش در فناوری',
    portraitAlt: 'قاب تصویر شخصی احسان راهرو — قابل جایگزینی از پنل مدیریت',
    portraitHint: 'تصویر شخصی',
    scroll: 'اسکرول کنید',
    aside: 'تبدیل ایده به تجربه‌های دیجیتال.',
  },
  about: {
    label: 'درباره من',
    heading: 'مسیر من در دنیای فناوری',
    lead: 'از حدود دوازده سالگی با کامپیوتر آشنا شدم و همان کنجکاوی اولیه، مسیر یادگیری‌ام را ساخت.',
    paragraphs: [
      'از حدود دوازده سالگی کاوش در فناوری را آغاز کردم؛ از سرهم‌بندی قطعات و نصب نرم‌افزار تا ساخت نخستین صفحه‌های وب. آن کنجکاوی ساده کم‌کم به علاقه‌ای جدی به طراحی وب، برنامه‌نویسی و تجربه‌های دیجیتال تبدیل شد.',
      'امروز دانشجوی علوم کامپیوتر هستم و روی طراحی و توسعه وب تمرکز دارم: طراحی رابط کاربری در فیگما، ساخت قالب‌های وردپرس، و پیاده‌سازی رابط‌های واکنش‌گرا با HTML و CSS. در کنار آن پایتون و مبانی جاوااسکریپت را تمرین می‌کنم و ابزارهای هوش مصنوعی را برای ساختن سریع‌تر و بهتر آزمایش می‌کنم.',
      'روش من ساده است: یاد بگیرم، بسازم، بازخورد بگیرم و بهتر کنم. هدفم رشد پیوسته به‌عنوان توسعه‌دهنده و کاوش در نقطه تلاقی فناوری، طراحی و هوش مصنوعی است.',
    ],
    stats: [
      { value: '۱۲+', label: 'سال کاوش در فناوری' },
      { value: '۶', label: 'پروژه نمونه' },
      { value: '۲', label: 'زبان سایت' },
    ],
    portraitAlt: 'قاب تصویر احسان راهرو در بخش درباره من',
    focusTitle: 'تمرکز فعلی',
    focus: ['طراحی رابط کاربری', 'توسعه فرانت‌اند', 'وردپرس و المنتور', 'هوش مصنوعی و مهندسی پرامپت'],
  },
  journey: {
    label: 'مسیر فناوری',
    heading: 'از کنجکاوی تا ساختن',
    lead: 'مراحل مسیر من، بدون تاریخ‌های ساختگی — فقط آنچه واقعاً تجربه کرده‌ام.',
    items: [
      { label: '۱۲ سالگی', title: 'نخستین گام‌ها در فناوری', text: 'آشنایی با کامپیوتر، کنجکاوی درباره اینکه چیزها چگونه کار می‌کنند و شروع آزمون‌وخطا.' },
      { label: 'یادگیری', title: 'کاوش در کامپیوتر و ابزارهای دیجیتال', text: 'نصب و تنظیم نرم‌افزار، آشنایی با سیستم‌عامل‌ها و ساختن نخستین فایل‌های وب.' },
      { label: 'طراحی وب', title: 'HTML، CSS و طراحی واکنش‌گرا', text: 'یادگیری ساختار صفحه، چیدمان با Flexbox و Grid و طراحی برای اندازه‌های مختلف صفحه.' },
      { label: 'برنامه‌نویسی', title: 'پایتون و مبانی جاوااسکریپت', text: 'تمرین منطق برنامه‌نویسی، نوشتن اسکریپت‌های کوچک و افزودن تعامل به صفحه‌ها.' },
      { label: 'توسعه خلاق', title: 'فیگما و محصولات دیجیتال', text: 'طراحی رابط در فیگما، ساخت وایرفریم و تبدیل طرح به صفحه واقعی.' },
      { label: 'کاوش هوش مصنوعی', title: 'ابزارهای هوش مصنوعی و مهندسی پرامپت', text: 'آزمایش مدل‌ها و ابزارهای هوش مصنوعی برای طراحی، نوشتن و ساختن سریع‌تر.' },
    ],
  },
  projects: {
    label: 'نمونه‌کارهای منتخب',
    heading: 'کارهایی که ساخته‌ام',
    lead: 'مجموعه‌ای از طراحی‌ها و تمرین‌های واقعی. همه موارد زیر محتوای نمایشی و قابل ویرایش از پنل مدیریت هستند.',
    filter: 'دسته‌بندی',
    all: 'همه',
    search: 'جستجو در نمونه‌کارها',
    searchEmpty: 'نتیجه‌ای پیدا نشد',
    sort: 'ترتیب',
    sortNewest: 'جدیدترین',
    sortOldest: 'قدیمی‌ترین',
    sortAz: 'الفبا',
    featured: 'منتخب',
    featuredOnly: 'فقط منتخب‌ها',
    view: 'مشاهده پروژه',
    details: 'جزئیات',
    tech: 'فناوری‌ها',
    year: 'سال',
    status: 'وضعیت',
    role: 'نقش',
    live: 'مشاهده آنلاین',
    repo: 'کد پروژه',
    gallery: 'تصاویر پروژه',
    back: 'همه نمونه‌کارها',
    next: 'پروژه بعدی',
    count: 'پروژه',
    empty: 'هنوز پروژه‌ای ثبت نشده است.',
    emptyHint: 'از پنل مدیریت، نخستین پروژه خود را اضافه کنید.',
    demoNote: 'محتوای نمایشی',
    overview: 'درباره این پروژه',
  },
  skills: {
    label: 'مهارت‌ها',
    heading: 'ابزارهایی که با آن‌ها کار می‌کنم',
    lead: 'سطح‌ها توصیفی هستند، نه درصدی — چون یادگیری من در حرکت است.',
    levels: {
      learning: 'در حال یادگیری',
      practice: 'در حال تمرین',
      confident: 'مسلط',
      exploring: 'در حال کاوش',
    },
    groups: [
      {
        title: 'توسعه وب',
        items: [
          { name: 'HTML', level: 'confident' },
          { name: 'CSS', level: 'confident' },
          { name: 'طراحی واکنش‌گرا', level: 'confident' },
          { name: 'CSS Grid', level: 'practice' },
          { name: 'Flexbox', level: 'confident' },
          { name: 'JavaScript', level: 'learning' },
        ],
      },
      {
        title: 'برنامه‌نویسی',
        items: [
          { name: 'Python', level: 'practice' },
          { name: 'مبانی JavaScript', level: 'learning' },
        ],
      },
      {
        title: 'وردپرس',
        items: [
          { name: 'WordPress', level: 'practice' },
          { name: 'Elementor', level: 'practice' },
          { name: 'طراحی سایت', level: 'confident' },
        ],
      },
      {
        title: 'هوش مصنوعی و فناوری',
        items: [
          { name: 'هوش مصنوعی', level: 'exploring' },
          { name: 'مهندسی پرامپت', level: 'practice' },
          { name: 'ابزارهای هوش مصنوعی', level: 'practice' },
        ],
      },
      {
        title: 'طراحی',
        items: [
          { name: 'Figma', level: 'practice' },
          { name: 'طراحی رابط و تجربه کاربری', level: 'learning' },
          { name: 'وایرفریم', level: 'practice' },
          { name: 'طراحی بصری', level: 'practice' },
        ],
      },
    ],
  },
  process: {
    label: 'فرآیند کار',
    heading: 'چطور کار می‌کنم',
    lead: 'پنج گام ساده و تکرارشدنی، از فهم مسئله تا بهبود نهایی.',
    steps: [
      { title: 'کشف', text: 'فهم مسئله، نیازها و محدودیت‌های پروژه.' },
      { title: 'پژوهش', text: 'بررسی ایده‌ها، منابع و راه‌حل‌های ممکن.' },
      { title: 'طراحی', text: 'ساخت مفاهیم بصری و تجربه کاربری.' },
      { title: 'توسعه', text: 'تبدیل طراحی به محصولی کارا و واکنش‌گرا.' },
      { title: 'بهبود', text: 'آزمایش، اصلاح و بهینه‌سازی نتیجه.' },
    ],
  },
  resume: {
    label: 'سوابق',
    heading: 'تحصیلات و مسیر یادگیری',
    lead: 'بدون ادعای تجربه کاری؛ فقط آنچه آموخته‌ام و می‌سازم.',
    education: 'تحصیلات',
    experience: 'تجربه',
    emptyExperience: 'هنوز تجربه کاری ثبت نشده است. این بخش از پنل مدیریت قابل تکمیل است.',
    present: 'تا کنون',
    downloadCv: 'دانلود رزومه',
    cvNote: 'رزومه در قالب PDF به‌زودی جایگزین می‌شود.',
  },
  services: {
    label: 'خدمات و همکاری',
    heading: 'در چه زمینه‌هایی می‌توانیم همکاری کنیم',
    lead: 'توانمندی‌هایی که روی آن‌ها کار می‌کنم — با صداقت درباره سطح تجربه‌ام.',
    items: [
      { title: 'طراحی وب‌سایت', text: 'طراحی چیدمان و رابط سایت با تمرکز بر خوانایی و هویت بصری.' },
      { title: 'ساخت سایت وردپرس', text: 'پیاده‌سازی سایت با وردپرس و المنتور، از طرح تا انتشار.' },
      { title: 'توسعه فرانت‌اند واکنش‌گرا', text: 'تبدیل طرح به HTML و CSS تمیز، سازگار با موبایل و دسکتاپ.' },
      { title: 'طراحی رابط و تجربه کاربری', text: 'وایرفریم، ساختار صفحه و طراحی رابط در فیگما.' },
      { title: 'طراحی لندینگ پیج', text: 'صفحه فرود متمرکز بر پیام روشن و مسیر مشخص برای کاربر.' },
      { title: 'راهکارهای دیجیتال با کمک هوش مصنوعی', text: 'استفاده از ابزارهای هوش مصنوعی برای سرعت و کیفیت بیشتر در ساخت.' },
    ],
  },
  testimonials: {
    label: 'نظرها',
    heading: 'آنچه دیگران می‌گویند',
  },
  contact: {
    label: 'تماس',
    heading: 'بیایید یک تجربه دیجیتال متفاوت بسازیم.',
    lead: 'همیشه برای یادگیری، همکاری و کاوش ایده‌های تازه آماده‌ام.',
    formTitle: 'پیام بفرستید',
    name: 'نام',
    email: 'ایمیل',
    subject: 'موضوع',
    message: 'پیام',
    send: 'ارسال پیام',
    sending: 'در حال ارسال…',
    success: 'پیام شما ثبت شد. به‌زودی پاسخ می‌دهم.',
    error: 'ارسال پیام انجام نشد. می‌توانید مستقیم ایمیل بزنید.',
    required: 'این فیلد الزامی است.',
    invalidEmail: 'ایمیل معتبر وارد کنید.',
    tooShort: 'کمی بیشتر توضیح دهید.',
    fallback: 'یا مستقیم ایمیل بزنید',
    infoTitle: 'راه‌های ارتباط',
    emailLabel: 'ایمیل',
    phoneLabel: 'تلگرام / تلفن',
    instagram: 'اینستاگرام',
    github: 'گیت‌هاب',
    linkedin: 'لینکدین',
    location: 'ایران — همکاری از راه دور',
    availability: 'پاسخ‌گویی معمولاً کمتر از ۴۸ ساعت',
  },
  footer: {
    tagline: 'تبدیل کنجکاوی به تجربه‌های دیجیتال.',
    navTitle: 'مسیرها',
    socialTitle: 'شبکه‌ها',
    emailTitle: 'ایمیل',
    rights: 'همه حقوق محفوظ است.',
    studio: 'پنل مدیریت',
    built: 'ساخته‌شده با دقت، در حال یادگیری مداوم.',
  },
};

const en: Dict = {
  meta: {
    home: {
      title: 'Ehsan Rahro — Web Designer & Technology Enthusiast',
      description:
        'Ehsan Rahro is a computer science student and web designer turning curiosity into digital experiences — web design, WordPress, UI and AI exploration.',
    },
    projects: {
      title: 'Selected Projects — Ehsan Rahro',
      description: 'A selection of web design, frontend, WordPress, UI/UX and AI exploration projects.',
    },
    about: {
      title: 'About — Ehsan Rahro',
      description: 'My journey through technology, from childhood curiosity to designing and building digital experiences.',
    },
    resume: {
      title: 'Resume & Skills — Ehsan Rahro',
      description: 'Education, learning path, skills and work process of Ehsan Rahro.',
    },
    contact: {
      title: 'Contact — Ehsan Rahro',
      description: 'Get in touch for collaboration, questions or a conversation about new ideas.',
    },
  },
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    resume: 'Resume',
    contact: 'Contact',
  },
  ui: {
    menu: 'Menu',
    close: 'Close',
    theme: 'Switch theme',
    language: 'Switch language',
    backToTop: 'Back to top',
    viewAll: 'All projects',
    demo: 'Demo',
    skip: 'Skip to content',
    loading: 'Loading…',
    error: 'Something went wrong. Please try again.',
  },
  hero: {
    greeting: "Hello, I'm Ehsan Rahro.",
    ghost: 'PORTFOLIO',
    ghostFa: 'نمونه‌کارها',
    name: ['EHSAN', 'RAHRO'],
    role: 'Web Designer & Technology Enthusiast',
    lead: 'I design and build modern digital experiences, explore emerging technologies, and turn creative ideas into functional products.',
    status: 'Available for collaboration',
    explore: 'Explore projects',
    cv: 'Download CV',
    since: 'Since age 12',
    sinceLabel: 'Exploring technology',
    portraitAlt: 'Replaceable portrait frame for Ehsan Rahro',
    portraitHint: 'Your portrait',
    scroll: 'Scroll',
    aside: 'Turning ideas into digital experiences.',
  },
  about: {
    label: 'About me',
    heading: 'A Journey Through Technology.',
    lead: 'I met computers around the age of twelve, and that first curiosity shaped the way I learn.',
    paragraphs: [
      'I started exploring technology when I was about twelve — taking things apart, installing software, and building my first web pages. That simple curiosity gradually grew into a serious interest in web design, programming and digital experiences.',
      'Today I am a computer science student focused on design and frontend work: designing interfaces in Figma, building WordPress sites, and implementing responsive layouts with HTML and CSS. Alongside that I practise Python and JavaScript fundamentals, and experiment with AI tools to build faster and better.',
      'My approach is simple: learn, build, get feedback, improve. My goal is to keep growing as a developer and explore the intersection of technology, design and artificial intelligence.',
    ],
    stats: [
      { value: '12+', label: 'Years exploring technology' },
      { value: '6', label: 'Demo projects' },
      { value: '2', label: 'Site languages' },
    ],
    portraitAlt: 'Portrait frame for Ehsan Rahro in the about section',
    focusTitle: 'Current focus',
    focus: ['Interface design', 'Frontend development', 'WordPress & Elementor', 'AI & prompt engineering'],
  },
  journey: {
    label: 'Technology journey',
    heading: 'From curiosity to building',
    lead: 'The stages of my path — no invented dates, only what I actually experienced.',
    items: [
      { label: 'Age 12', title: 'First steps into technology', text: 'Getting to know computers, wondering how things work, and starting to experiment.' },
      { label: 'Learning', title: 'Exploring computers and digital tools', text: 'Installing and configuring software, understanding operating systems, building my first web files.' },
      { label: 'Web design', title: 'HTML, CSS and responsive design', text: 'Learning page structure, layout with Flexbox and Grid, and designing for different screen sizes.' },
      { label: 'Programming', title: 'Python and JavaScript fundamentals', text: 'Practising programming logic, writing small scripts, and adding interaction to pages.' },
      { label: 'Creative development', title: 'Figma and digital products', text: 'Designing interfaces in Figma, building wireframes, and turning designs into real pages.' },
      { label: 'AI exploration', title: 'AI tools and prompt engineering', text: 'Testing models and AI tools for design, writing and building more quickly.' },
    ],
  },
  projects: {
    label: 'Selected projects',
    heading: 'Work I have built',
    lead: 'A set of designs and exercises. Everything below is demonstration content, editable from the studio.',
    filter: 'Category',
    all: 'All',
    search: 'Search projects',
    searchEmpty: 'No projects match that search',
    sort: 'Sort',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    sortAz: 'A–Z',
    featured: 'Featured',
    featuredOnly: 'Featured only',
    view: 'View project',
    details: 'Details',
    tech: 'Technologies',
    year: 'Year',
    status: 'Status',
    role: 'Role',
    live: 'View live',
    repo: 'Source code',
    gallery: 'Project gallery',
    back: 'All projects',
    next: 'Next project',
    count: 'projects',
    empty: 'No projects yet.',
    emptyHint: 'Add your first project from the studio.',
    demoNote: 'Demonstration content',
    overview: 'About this project',
  },
  skills: {
    label: 'Skills',
    heading: 'Tools I work with',
    lead: 'Levels are descriptive, not percentages — my learning is always moving.',
    levels: {
      learning: 'Learning',
      practice: 'Practising',
      confident: 'Confident',
      exploring: 'Exploring',
    },
    groups: [
      {
        title: 'Web development',
        items: [
          { name: 'HTML', level: 'confident' },
          { name: 'CSS', level: 'confident' },
          { name: 'Responsive design', level: 'confident' },
          { name: 'CSS Grid', level: 'practice' },
          { name: 'Flexbox', level: 'confident' },
          { name: 'JavaScript', level: 'learning' },
        ],
      },
      {
        title: 'Programming',
        items: [
          { name: 'Python', level: 'practice' },
          { name: 'JavaScript fundamentals', level: 'learning' },
        ],
      },
      {
        title: 'WordPress',
        items: [
          { name: 'WordPress', level: 'practice' },
          { name: 'Elementor', level: 'practice' },
          { name: 'Website design', level: 'confident' },
        ],
      },
      {
        title: 'AI & technology',
        items: [
          { name: 'Artificial intelligence', level: 'exploring' },
          { name: 'Prompt engineering', level: 'practice' },
          { name: 'AI tools', level: 'practice' },
        ],
      },
      {
        title: 'Design',
        items: [
          { name: 'Figma', level: 'practice' },
          { name: 'UI/UX design', level: 'learning' },
          { name: 'Wireframing', level: 'practice' },
          { name: 'Visual design', level: 'practice' },
        ],
      },
    ],
  },
  process: {
    label: 'Work process',
    heading: 'How I work',
    lead: 'Five simple, repeatable steps — from understanding the problem to the final polish.',
    steps: [
      { title: 'Discover', text: 'Understanding the problem, requirements and constraints.' },
      { title: 'Research', text: 'Exploring ideas, references and possible solutions.' },
      { title: 'Design', text: 'Creating visual concepts and user experiences.' },
      { title: 'Develop', text: 'Turning designs into a functional, responsive product.' },
      { title: 'Improve', text: 'Testing, refining and optimising the result.' },
    ],
  },
  resume: {
    label: 'Resume',
    heading: 'Education & learning path',
    lead: 'No invented employment history — only what I have studied and built.',
    education: 'Education',
    experience: 'Experience',
    emptyExperience: 'No experience entries yet. This section can be filled from the studio.',
    present: 'Present',
    downloadCv: 'Download CV',
    cvNote: 'A PDF CV will replace this link soon.',
  },
  services: {
    label: 'Services & collaboration',
    heading: 'Where we can work together',
    lead: 'Capabilities I am building — honest about the level of experience behind them.',
    items: [
      { title: 'Website design', text: 'Layout and interface design focused on readability and visual identity.' },
      { title: 'WordPress development', text: 'Building sites with WordPress and Elementor, from design to publishing.' },
      { title: 'Responsive frontend', text: 'Turning designs into clean HTML and CSS that works on mobile and desktop.' },
      { title: 'UI/UX design', text: 'Wireframes, page structure and interface design in Figma.' },
      { title: 'Landing page design', text: 'A landing page built around one clear message and a clear path.' },
      { title: 'AI-assisted digital solutions', text: 'Using AI tools for more speed and quality while building.' },
    ],
  },
  testimonials: {
    label: 'Testimonials',
    heading: 'What others say',
  },
  contact: {
    label: 'Contact',
    heading: "LET'S BUILD SOMETHING GREAT.",
    lead: "I'm always interested in learning, collaborating, and exploring new ideas.",
    formTitle: 'Send a message',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    success: 'Your message is in. I will get back to you soon.',
    error: 'The message could not be sent. You can email me directly instead.',
    required: 'This field is required.',
    invalidEmail: 'Enter a valid email address.',
    tooShort: 'A little more detail, please.',
    fallback: 'or email me directly',
    infoTitle: 'Ways to reach me',
    emailLabel: 'Email',
    phoneLabel: 'Telegram / Phone',
    instagram: 'Instagram',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    location: 'Iran — working remotely',
    availability: 'Usually replies within 48 hours',
  },
  footer: {
    tagline: 'Turning Curiosity Into Digital Experiences.',
    navTitle: 'Navigate',
    socialTitle: 'Social',
    emailTitle: 'Email',
    rights: 'All rights reserved.',
    studio: 'Studio',
    built: 'Built with care, always learning.',
  },
};

export const dict: Record<Locale, Dict> = { fa, en };

export function getDict(locale: Locale): Dict {
  return dict[locale] ?? dict[DEFAULT_LOCALE];
}
