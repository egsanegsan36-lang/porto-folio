import type Database from 'better-sqlite3';
import { SETTINGS_DEFAULTS } from './defaults';

type DemoProject = {
  slug: string;
  title_fa: string;
  title_en: string;
  category: string;
  summary_fa: string;
  summary_en: string;
  body_fa: string;
  body_en: string;
  tech: string;
  year: string;
  status: string;
  featured: number;
  cover_url: string;
};

/**
 * Demonstration entries. Every field is editable from the studio, and each one
 * is flagged `demo = 1` so the interface can label it honestly. They are
 * concept / practice work — not client projects.
 */
const DEMO_PROJECTS: DemoProject[] = [
  {
    slug: 'veloce-editorial-commerce',
    title_fa: 'ولوچه — فروشگاه ادیتوریال',
    title_en: 'Veloce — Editorial Commerce',
    category: 'web-design',
    summary_fa: 'مفهوم یک فروشگاه دوچرخه با چیدمان ادیتوریال، تایپوگرافی بزرگ و فضای منفی سخاوتمندانه.',
    summary_en: 'A bicycle store concept built on editorial layout, oversized type and generous negative space.',
    body_fa: 'ولوچه یک تمرین طراحی رابط است: چگونه یک فروشگاه می‌تواند مثل یک مجله خوانده شود؟ صفحه با یک تصویر تمام‌عرض و تیتر بزرگ شروع می‌شود، سپس محصولات در یک شبکه نامتقارن با اعداد بزرگ و توضیح‌های کوتاه قرار می‌گیرند.\n\nتمرکز اصلی روی سلسله‌مراتب بصری بود: نام محصول، قیمت و دسته‌بندی هر کدام وزن متفاوتی دارند تا کاربر بدون خواندن همه متن مسیر خود را پیدا کند. کل ساختار با CSS Grid و واحدهای نسبی پیاده‌سازی شده تا در هر عرض صفحه بازآرایی شود.',
    body_en: 'Veloce is a UI exercise: what if a store could be read like a magazine? The page opens with a full-bleed image and an oversized headline, then products sit in an asymmetric grid with large numerals and very short descriptions.\n\nThe real work was visual hierarchy: product name, price and category each carry a different weight so a visitor can find their path without reading everything. The whole structure is built with CSS Grid and relative units so it reflows at any width.',
    tech: 'HTML, CSS, Figma, CSS Grid',
    year: '2025',
    status: 'completed',
    featured: 1,
    cover_url: '/images/projects/veloce.svg',
  },
  {
    slug: 'wordpress-studio-template',
    title_fa: 'قالب استودیویی وردپرس',
    title_en: 'WordPress Studio Template',
    category: 'wordpress',
    summary_fa: 'قالب سایت شخصی با المنتور، بخش‌های قابل استفاده مجدد و تنظیمات سراسری رنگ و تایپوگرافی.',
    summary_en: 'A personal site template built with Elementor, reusable sections and global colour and type settings.',
    body_fa: 'این قالب با هدف ساده‌سازی ساخت سایت شخصی در وردپرس ساخته شد. همه بخش‌ها به‌صورت الگوهای قابل استفاده مجدد در المنتور ذخیره می‌شوند و رنگ‌ها و فونت‌ها از طریق تنظیمات سراسری مدیریت می‌شوند تا تغییر هویت بصری فقط یک بار انجام شود.\n\nنکته مهم برای من، انتقال تمیز طراحی به وردپرس بود: کلاس‌های CSS معنادار، فاصله‌گذاری یکسان و تصاویر با اندازه‌های مشخص تا خروجی وردپرس شبیه طرح فیگما بماند.',
    body_en: 'This template was built to make personal sites in WordPress simpler. Every section is saved as a reusable Elementor template, and colours and fonts are managed through global settings so a visual identity change happens once.\n\nThe important part for me was a clean hand-off from design to WordPress: meaningful CSS classes, consistent spacing and fixed image sizes so the WordPress output stays close to the Figma design.',
    tech: 'WordPress, Elementor, CSS',
    year: '2025',
    status: 'completed',
    featured: 1,
    cover_url: '/images/projects/wordpress.svg',
  },
  {
    slug: 'prism-design-system',
    title_fa: 'پریزم — سیستم طراحی',
    title_en: 'Prism — Design System',
    category: 'ui-ux',
    summary_fa: 'یک سیستم طراحی کوچک: مقیاس تایپوگرافی، توکن‌های رنگ، اجزای پایه و مستندسازی در فیگما.',
    summary_en: 'A small design system: type scale, colour tokens, base components and documentation in Figma.',
    body_fa: 'پریزم تلاشی برای منظم کردن طراحی‌های پراکنده‌ام بود. ابتدا یک مقیاس تایپوگرافی و مجموعه‌ای از توکن‌های رنگ تعریف کردم، سپس اجزای پایه — دکمه، فیلد، برچسب، کارت — را با حالت‌های تعاملی ساختم.\n\nدرس اصلی این پروژه این بود که محدودیت به کیفیت کمک می‌کند: وقتی فقط سه اندازه تیتر و دو وزن فونت دارید، تصمیم‌های طراحی سریع‌تر و یکدست‌تر می‌شوند.',
    body_en: 'Prism was an attempt to organise my scattered design work. I started with a type scale and a set of colour tokens, then built the base components — button, field, tag, card — with their interactive states.\n\nThe main lesson was that constraints improve quality: with only three heading sizes and two font weights, design decisions get faster and more consistent.',
    tech: 'Figma, Design Tokens, UI/UX',
    year: '2024',
    status: 'completed',
    featured: 1,
    cover_url: '/images/projects/prism.svg',
  },
  {
    slug: 'prompt-lab',
    title_fa: 'پرامپت‌لب — دفتر آزمایش پرامپت',
    title_en: 'Prompt Lab — Prompt Notebook',
    category: 'ai',
    summary_fa: 'مجموعه‌ای ساختاریافته از پرامپت‌های آزمایش‌شده برای طراحی، نوشتن و برنامه‌نویسی.',
    summary_en: 'A structured collection of tested prompts for design, writing and programming tasks.',
    body_fa: 'پرامپت‌لب یک آزمایش شخصی است: هر پرامپت را در سه نسخه می‌نویسم، خروجی‌ها را مقایسه می‌کنم و نسخه‌ای را که پایدارتر بود نگه می‌دارم. هر ورودی شامل نقش، زمینه، محدودیت‌ها و قالب خروجی است.\n\nهدف این نیست که بگویم پرامپت‌نویسی جادو است؛ هدف این است که بفهمم چطور می‌توان با ابزارهای هوش مصنوعی سریع‌تر پیش‌نویس ساخت و بعد آن را با قضاوت انسانی اصلاح کرد.',
    body_en: 'Prompt Lab is a personal experiment: I write each prompt in three versions, compare the outputs, and keep the version that held up most consistently. Every entry includes a role, context, constraints and an output format.\n\nThe point is not that prompting is magic — it is understanding how AI tools can produce a faster first draft that still needs human judgement to refine.',
    tech: 'Prompt Engineering, AI Tools',
    year: '2025',
    status: 'in-progress',
    featured: 0,
    cover_url: '/images/projects/promptlab.svg',
  },
  {
    slug: 'py-notes',
    title_fa: 'پای‌نوتس — تمرین‌های پایتون',
    title_en: 'Py Notes — Python Exercises',
    category: 'python',
    summary_fa: 'اسکریپت‌های کوچک برای تمرین منطق برنامه‌نویسی و کار با فایل و داده.',
    summary_en: 'Small scripts for practising programming logic, files and data handling.',
    body_fa: 'پای‌نوتس مجموعه‌ای از تمرین‌های پایتون است: خواندن و پردازش فایل متنی، کار با لیست و دیکشنری، نوشتن توابع کوچک و حل مسئله‌های ساده. هر فایل یک مفهوم را تمرین می‌کند و در بالای آن توضیح کوتاهی نوشته شده.\n\nبرای من این پروژه مهم است چون نشان می‌دهد چطور از «خواندن آموزش» به «نوشتن کد قابل اجرا» رسیده‌ام.',
    body_en: 'Py Notes is a set of Python exercises: reading and processing text files, working with lists and dictionaries, writing small functions and solving simple problems. Each file practises one concept with a short explanation at the top.\n\nThis project matters to me because it marks the move from reading tutorials to writing code that actually runs.',
    tech: 'Python, File I/O',
    year: '2024',
    status: 'in-progress',
    featured: 0,
    cover_url: '/images/projects/pynotes.svg',
  },
  {
    slug: 'lumen-landing-study',
    title_fa: 'لومن — مطالعه لندینگ پیج',
    title_en: 'Lumen — Landing Page Study',
    category: 'frontend',
    summary_fa: 'صفحه فرود تک‌صفحه‌ای با تایپوگرافی بزرگ، انیمیشن ظریف و پیاده‌سازی واکنش‌گرای کامل.',
    summary_en: 'A single-page landing study with oversized type, subtle motion and a fully responsive build.',
    body_fa: 'لومن یک تمرین فرانت‌اند است: چقدر می‌توان با HTML و CSS خالص ساخت؟ صفحه شامل هدر چسبان، بخش قهرمان با تایپوگرافی بسیار بزرگ، شبکه ویژگی‌ها و یک بخش تماس است.\n\nروی جزئیات حرکت کار کردم — ورود تدریجی متن، خطوط قرمز نازک و انتقال نرم — و همه آن‌ها را با احترام به تنظیم prefers-reduced-motion پیاده کردم.',
    body_en: 'Lumen is a frontend exercise: how much can be built with plain HTML and CSS? The page has a sticky header, a hero with very large type, a feature grid and a contact block.\n\nI focused on motion detail — staged text entrance, thin red rules, smooth transitions — and implemented all of it respecting prefers-reduced-motion.',
    tech: 'HTML, CSS, JavaScript',
    year: '2024',
    status: 'completed',
    featured: 0,
    cover_url: '/images/projects/lumen.svg',
  },
];

export function seed(db: Database.Database) {
  const projectCount = db.prepare('SELECT COUNT(*) AS n FROM projects').get() as { n: number };
  if (projectCount.n === 0) {
    const insert = db.prepare(`
      INSERT INTO projects
        (slug, title_fa, title_en, category, summary_fa, summary_en, body_fa, body_en,
         tech, year, status, featured, demo, cover_url, gallery, sort_order)
      VALUES
        (@slug, @title_fa, @title_en, @category, @summary_fa, @summary_en, @body_fa, @body_en,
         @tech, @year, @status, @featured, 1, @cover_url, '[]', @sort_order)
    `);
    DEMO_PROJECTS.forEach((project, index) => {
      insert.run({ ...project, sort_order: index + 1 });
    });
  }

  const experienceCount = db.prepare('SELECT COUNT(*) AS n FROM experiences').get() as { n: number };
  if (experienceCount.n === 0) {
    db.prepare(`
      INSERT INTO experiences
        (kind, title_fa, title_en, org_fa, org_en, start_label, end_label, desc_fa, desc_en, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'education',
      'دانشجوی علوم کامپیوتر',
      'Computer Science Student',
      '',
      '',
      '',
      '',
      'در حال تحصیل در رشته علوم کامپیوتر؛ با تمرکز بر مبانی برنامه‌نویسی، ساختار داده و طراحی نرم‌افزار.',
      'Currently studying computer science, focused on programming fundamentals, data structures and software design.',
      1,
    );
  }

  const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  for (const [key, value] of Object.entries(SETTINGS_DEFAULTS)) {
    insertSetting.run(key, value);
  }
}
