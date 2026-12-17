/**
 * Content schemas — the single source of truth for what a project (and every
 * other editable collection) contains, in both languages.
 *
 * The shape intentionally mirrors WordPress concepts:
 *   collection  -> custom post type (project, testimonial, …)
 *   category    -> taxonomy term
 *   status      -> post status-ish enum
 *   fields      -> post meta (bilingual values map to Polylang/WPML copies)
 */

export const categories = [
  { id: 'web-design', fa: 'طراحی وب', en: 'Web Design' },
  { id: 'frontend', fa: 'توسعه فرانت‌اند', en: 'Frontend Development' },
  { id: 'wordpress', fa: 'وردپرس', en: 'WordPress' },
  { id: 'uiux', fa: 'طراحی رابط و تجربه کاربری', en: 'UI/UX Design' },
  { id: 'ai', fa: 'هوش مصنوعی', en: 'Artificial Intelligence' },
  { id: 'python', fa: 'پایتون', en: 'Python' },
  { id: 'experiment', fa: 'آزمایش‌های شخصی', en: 'Personal Experiments' }
];

export const statuses = [
  { id: 'concept', fa: 'کانسپت', en: 'Concept' },
  { id: 'in-progress', fa: 'در حال ساخت', en: 'In Progress' },
  { id: 'live', fa: 'منتشر شده', en: 'Live' }
];

export const skillGroups = [
  { id: 'web', fa: 'توسعه وب', en: 'Web Development' },
  { id: 'programming', fa: 'برنامه‌نویسی', en: 'Programming' },
  { id: 'wordpress', fa: 'وردپرس', en: 'WordPress' },
  { id: 'ai', fa: 'هوش مصنوعی و فناوری', en: 'AI & Technology' },
  { id: 'design', fa: 'طراحی', en: 'Design' }
];

/** Proficiency is described in words, never as an invented percentage. */
export const skillLevels = [
  { id: 'exploring', fa: 'در حال کشف', en: 'Exploring', step: 1 },
  { id: 'learning', fa: 'در حال یادگیری', en: 'Learning', step: 2 },
  { id: 'comfortable', fa: 'راحت', en: 'Comfortable', step: 3 },
  { id: 'confident', fa: 'مسلط', en: 'Confident', step: 4 }
];

export const serviceIcons = [
  { id: 'layout', fa: 'چیدمان', en: 'Layout' },
  { id: 'wordpress', fa: 'وردپرس', en: 'WordPress' },
  { id: 'code', fa: 'کد', en: 'Code' },
  { id: 'pen', fa: 'طراحی', en: 'Design' },
  { id: 'spark', fa: 'ایده', en: 'Idea' },
  { id: 'ai', fa: 'هوش مصنوعی', en: 'AI' }
];

const L = (fa, en) => ({ fa, en });

export const collections = {
  projects: {
    label: L('نمونه‌کارها', 'Projects'),
    titleField: 'title',
    fields: [
      { key: 'title', type: 'i18n', label: L('عنوان', 'Title'), required: true },
      { key: 'slug', type: 'slug', label: L('نشانی صفحه', 'Slug'), hint: L('خالی بگذارید تا از عنوان ساخته شود.', 'Leave empty to generate from the title.') },
      { key: 'category', type: 'select', label: L('دسته‌بندی', 'Category'), options: categories },
      { key: 'status', type: 'select', label: L('وضعیت', 'Status'), options: statuses },
      { key: 'year', type: 'text', label: L('سال', 'Year') },
      { key: 'featured', type: 'boolean', label: L('منتخب', 'Featured') },
      { key: 'demo', type: 'boolean', label: L('محتوای نمایشی', 'Demonstration content') },
      { key: 'summary', type: 'i18n-textarea', label: L('توضیح کوتاه', 'Short description') },
      { key: 'description', type: 'i18n-lines', label: L('توضیحات کامل', 'Full description'), hint: L('هر پاراگراف را با یک خط خالی جدا کنید.', 'Separate paragraphs with a blank line.') },
      { key: 'tech', type: 'list', label: L('تکنولوژی‌ها', 'Technologies'), hint: L('با کاما جدا کنید.', 'Comma separated.') },
      { key: 'liveUrl', type: 'url', label: L('لینک پروژه', 'Live URL') },
      { key: 'repoUrl', type: 'url', label: L('لینک گیت‌هاب', 'GitHub URL') },
      { key: 'cover', type: 'image', label: L('تصویر کاور', 'Cover image') },
      { key: 'gallery', type: 'images', label: L('گالری تصاویر', 'Gallery images') }
    ]
  },
  skills: {
    label: L('مهارت‌ها', 'Skills'),
    titleField: 'label',
    fields: [
      { key: 'label', type: 'i18n', label: L('نام مهارت', 'Skill name'), required: true },
      { key: 'group', type: 'select', label: L('گروه', 'Group'), options: skillGroups },
      { key: 'level', type: 'select', label: L('سطح', 'Level'), options: skillLevels }
    ]
  },
  journey: {
    label: L('مسیر فناوری', 'Technology journey'),
    titleField: 'title',
    fields: [
      { key: 'stage', type: 'i18n', label: L('برچسب مرحله', 'Stage label') },
      { key: 'title', type: 'i18n', label: L('عنوان', 'Title'), required: true },
      { key: 'text', type: 'i18n-textarea', label: L('توضیح', 'Description') }
    ]
  },
  process: {
    label: L('فرایند کار', 'Work process'),
    titleField: 'title',
    fields: [
      { key: 'title', type: 'i18n', label: L('عنوان', 'Title'), required: true },
      { key: 'text', type: 'i18n-textarea', label: L('توضیح', 'Description') }
    ]
  },
  services: {
    label: L('خدمات', 'Services'),
    titleField: 'title',
    fields: [
      { key: 'title', type: 'i18n', label: L('عنوان', 'Title'), required: true },
      { key: 'icon', type: 'select', label: L('آیکون', 'Icon'), options: serviceIcons },
      { key: 'text', type: 'i18n-textarea', label: L('توضیح', 'Description') }
    ]
  },
  education: {
    label: L('تحصیلات', 'Education'),
    titleField: 'degree',
    fields: [
      { key: 'degree', type: 'i18n', label: L('مدرک / رشته', 'Degree') },
      { key: 'institution', type: 'i18n', label: L('مؤسسه', 'Institution') },
      { key: 'start', type: 'text', label: L('شروع', 'Start') },
      { key: 'end', type: 'text', label: L('پایان / فارغ‌التحصیلی', 'End / Expected graduation') },
      { key: 'status', type: 'i18n', label: L('وضعیت', 'Status') },
      { key: 'description', type: 'i18n-textarea', label: L('توضیح', 'Description') }
    ]
  },
  experience: {
    label: L('تجربه‌ها', 'Experience'),
    titleField: 'role',
    fields: [
      { key: 'role', type: 'i18n', label: L('نقش', 'Role') },
      { key: 'org', type: 'i18n', label: L('مجموعه', 'Organisation') },
      { key: 'period', type: 'i18n', label: L('بازه زمانی', 'Period') },
      { key: 'description', type: 'i18n-textarea', label: L('توضیح', 'Description') }
    ]
  },
  testimonials: {
    label: L('نظرات', 'Testimonials'),
    titleField: 'name',
    fields: [
      { key: 'name', type: 'text', label: L('نام', 'Name'), required: true },
      { key: 'role', type: 'i18n', label: L('نقش', 'Role') },
      { key: 'quote', type: 'i18n-textarea', label: L('متن نظر', 'Testimonial'), required: true },
      { key: 'avatar', type: 'image', label: L('تصویر', 'Avatar') },
      { key: 'published', type: 'boolean', label: L('نمایش در سایت', 'Visible on site') }
    ]
  }
};

export const settingsSchemas = {
  profile: {
    label: L('پروفایل و اطلاعات تماس', 'Profile & contact'),
    fields: [
      { key: 'name', type: 'i18n', label: L('نام کامل', 'Full name'), required: true },
      { key: 'role', type: 'i18n', label: L('عنوان حرفه‌ای', 'Professional title') },
      { key: 'headline', type: 'i18n', label: L('جمله معرفی', 'Intro line') },
      { key: 'brandStatement', type: 'i18n', label: L('شعار برند', 'Brand statement') },
      { key: 'supporting', type: 'i18n-textarea', label: L('متن پشتیبان هیرو', 'Hero supporting text') },
      { key: 'about', type: 'i18n-lines', label: L('درباره من', 'About'), hint: L('هر پاراگراف را با یک خط خالی جدا کنید.', 'Separate paragraphs with a blank line.') },
      { key: 'status', type: 'i18n', label: L('وضعیت همکاری', 'Availability') },
      { key: 'since', type: 'i18n', label: L('شروع مسیر', 'Journey start') },
      { key: 'email', type: 'text', label: L('ایمیل', 'Email') },
      { key: 'phone', type: 'text', label: L('تلفن', 'Phone') },
      { key: 'portrait', type: 'image', label: L('تصویر پرتره', 'Portrait') },
      { key: 'socials', type: 'pairs', label: L('شبکه‌های اجتماعی', 'Social links'), hint: L('هر خط: نام | نشانی', 'One per line: label | url') }
    ]
  }
};
