import { getDict, type Locale } from '@/lib/i18n';
import ContactForm from './ContactForm';

type Settings = {
  contact_email?: string;
  contact_phone?: string;
  instagram_url?: string;
  github_url?: string;
  linkedin_url?: string;
  telegram_url?: string;
};

export default function ContactSection({
  locale,
  settings,
}: {
  locale: Locale;
  settings: Settings;
}) {
  const t = getDict(locale);
  const email = settings.contact_email || 'ehssnlahory@gmail.com';
  const phone = settings.contact_phone || '09999492013';
  const digits = phone.replace(/[^\d+]/g, '');

  const links = [
    { label: t.contact.emailLabel, value: email, href: `mailto:${email}`, ltr: true },
    {
      label: t.contact.phoneLabel,
      value: phone,
      href: `tel:${digits}`,
      ltr: true,
    },
    { label: t.contact.instagram, value: 'ehsan_lahory', href: settings.instagram_url || '', ltr: true },
    { label: t.contact.github, value: 'egsanegsan36-lang', href: settings.github_url || '', ltr: true },
    { label: t.contact.linkedin, value: 'ehsan-rahro', href: settings.linkedin_url || '', ltr: true },
  ].filter((item) => item.href);

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact__inner">
        <div>
          <p className="eyebrow">
            <span className="eyebrow__index">09</span>
            <span>{t.contact.label}</span>
          </p>

          <h2 className="contact__heading" id="contact-title">
            {t.contact.heading}
          </h2>

          <p className="contact__lead">{t.contact.lead}</p>

          <ul className="contact__links">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  className="contact__link"
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  <span className="contact__link-label">{item.label}</span>
                  <span className={`contact__link-value${item.ltr ? '' : ' contact__link-value--rtl'}`}>
                    {item.value}
                    <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="contact__note">
            <span className="dot" aria-hidden="true" />
            {t.contact.location} · {t.contact.availability}
          </p>
        </div>

        <ContactForm locale={locale} />
      </div>
    </section>
  );
}
