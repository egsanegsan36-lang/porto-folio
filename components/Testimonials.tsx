import { getDict, bi, type Locale } from '@/lib/i18n';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import type { Testimonial } from '@/lib/data';

/**
 * Renders only real testimonials added through the studio. With none stored,
 * the whole section disappears — nothing is invented.
 */
export default function Testimonials({
  locale,
  items,
}: {
  locale: Locale;
  items: Testimonial[];
}) {
  if (!items.length) return null;
  const t = getDict(locale);

  return (
    <section className="section" id="testimonials" aria-labelledby="testimonials-title">
      <div className="shell">
        <SectionHead
          index="08"
          label={t.testimonials.label}
          title={t.testimonials.heading}
          id="testimonials-title"
        />

        <div className="testimonials">
          {items.map((item, index) => (
            <Reveal className="testimonial" key={item.id} delay={index * 70}>
              <blockquote className="testimonial__quote">
                {bi(locale, item.quote_fa, item.quote_en)}
              </blockquote>
              <div className="testimonial__meta">
                <span className="testimonial__name">{item.name}</span>
                {bi(locale, item.role_fa, item.role_en) ? (
                  <span className="testimonial__role">{bi(locale, item.role_fa, item.role_en)}</span>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
