import { useState } from 'react';

import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { api } from '../lib/api.js';
import { Portrait } from './Portrait.jsx';
import { ActionButton, ArrowLink, Pill, ProjectCard, Reveal, SectionHead } from './ui.jsx';
import { Check, Mail, Phone, Sparkles, socialIcon, serviceIcon } from './Icons.jsx';

/* --------------------------------------------------------------- intro */

export function PageIntro({ eyebrow, title, lede, children }) {
  return (
    <section className="pintro">
      <div className="pintro__aura" aria-hidden="true" />
      <div className="shell">
        <div className="pintro__inner" data-reveal>
          {eyebrow ? <Pill>{eyebrow}</Pill> : null}
          <h1 className="pintro__title">{title}</h1>
          {lede ? <p className="pintro__lede">{lede}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- about */

export function AboutSection({ showLink = false, hideHead = false }) {
  const { t, L, lines, n, path } = useI18n();
  const { data } = useContent();
  const profile = data.profile || {};
  const paragraphs = lines(profile.about);
  const identity = lines(profile.identity);

  return (
    <section className="section section--about" id="about">
      <div className="shell">
        {hideHead ? null : (
          <SectionHead
            eyebrow={t('section.about.eyebrow')}
            title={t('section.about.title')}
            lede={t('section.about.lede')}
          />
        )}

        <div className="about">
          <Reveal className="about__aside">
            <Portrait src={profile.portrait} variant="aside" />
            <dl className="about__facts">
              {profile.age ? (
                <div>
                  <dt>{t('about.ageLabel')}</dt>
                  <dd>{n(profile.age)}</dd>
                </div>
              ) : null}
              <div>
                <dt>{t('about.sinceLabel')}</dt>
                <dd>{L(profile.since)}</dd>
              </div>
              <div>
                <dt>{t('about.statusLabel')}</dt>
                <dd>{L(profile.status)}</dd>
              </div>
            </dl>
          </Reveal>

          <div className="about__body">
            {paragraphs.map((paragraph, index) => (
              <Reveal
                as="p"
                key={paragraph.slice(0, 24)}
                delay={index * 70}
                className={index === 0 ? 'about__lead' : 'about__text'}
              >
                {paragraph}
              </Reveal>
            ))}

            {identity.length ? (
              <Reveal className="about__identity" delay={180}>
                <h3 className="about__identity-title">{t('about.identity')}</h3>
                <ul className="taglist">
                  {identity.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            {showLink ? <ArrowLink to={path('about')}>{t('about.readMore')}</ArrowLink> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- journey */

export function JourneySection() {
  const { t, L, n } = useI18n();
  const { data } = useContent();
  const items = data.journey || [];

  return (
    <section className="section section--journey" id="journey">
      <div className="shell">
        <SectionHead
          eyebrow={t('section.journey.eyebrow')}
          title={t('section.journey.title')}
          lede={t('section.journey.lede')}
        />

        <ol className="timeline">
          {items.map((item, index) => (
            <li className="timeline__item" key={item.id} data-reveal style={{ '--reveal-delay': `${index * 60}ms` }}>
              <div className="timeline__stage">
                <span className="timeline__num">{n(String(index + 1).padStart(2, '0'))}</span>
                <span className="timeline__label">{L(item.stage)}</span>
              </div>
              <div className="timeline__body">
                <h3 className="timeline__title">{L(item.title)}</h3>
                <p className="timeline__text">{L(item.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- skills */

export function SkillsSection() {
  const { t, L, n } = useI18n();
  const { data } = useContent();
  const groups = data.skillGroups || [];
  const levels = data.skillLevels || [];
  const skills = data.skills || [];

  return (
    <section className="section section--skills" id="skills">
      <div className="shell">
        <SectionHead
          eyebrow={t('section.skills.eyebrow')}
          title={t('section.skills.title')}
          lede={t('section.skills.lede')}
        />

        <div className="skills">
          {groups.map((group, index) => {
            const items = skills.filter((skill) => skill.group === group.id);
            if (!items.length) return null;
            return (
              <Reveal className="skill-card" key={group.id} delay={index * 60}>
                <header className="skill-card__head">
                  <span className="skill-card__icon" aria-hidden="true">
                    <Sparkles />
                  </span>
                  <h3 className="skill-card__title">{t(`skills.group.${group.id}`) || L(group)}</h3>
                  <span className="skill-card__count">{n(items.length)}</span>
                </header>
                <ul className="skill-list">
                  {items.map((skill) => {
                    const level = levels.find((entry) => entry.id === skill.level) || levels[0] || { step: 1 };
                    return (
                      <li className="skill" key={skill.id}>
                        <span className="skill__label">{L(skill.label)}</span>
                        <span className="skill__meter" aria-hidden="true">
                          {[1, 2, 3, 4].map((step) => (
                            <i key={step} className={step <= (level.step || 1) ? 'is-on' : ''} />
                          ))}
                        </span>
                        <span className="skill__level">{L(level)}</span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>

        {levels.length ? (
          <div className="skills__legend" data-reveal>
            <span className="skills__legend-title">{t('skills.legend')}</span>
            <ul>
              {levels.map((level) => (
                <li key={level.id}>
                  <span className="skill__meter" aria-hidden="true">
                    {[1, 2, 3, 4].map((step) => (
                      <i key={step} className={step <= (level.step || 1) ? 'is-on' : ''} />
                    ))}
                  </span>
                  {L(level)}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- process */

export function ProcessSection() {
  const { t, L, n } = useI18n();
  const { data } = useContent();
  const steps = data.process || [];

  return (
    <section className="section section--process" id="process">
      <div className="shell">
        <SectionHead
          eyebrow={t('section.process.eyebrow')}
          title={t('section.process.title')}
          lede={t('section.process.lede')}
        />

        <ol className="process">
          {steps.map((step, index) => (
            <li className="process__step" key={step.id} data-reveal style={{ '--reveal-delay': `${index * 70}ms` }}>
              <span className="process__num">{n(String(index + 1).padStart(2, '0'))}</span>
              <span className="process__line" aria-hidden="true" />
              <h3 className="process__title">{L(step.title)}</h3>
              <p className="process__text">{L(step.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- resume */

export function ResumeSection({ compact = false }) {
  const { t, L, n } = useI18n();
  const { data } = useContent();
  const education = data.education || [];
  const experience = data.experience || [];

  return (
    <section className="section section--resume" id="resume">
      <div className="shell">
        {!compact ? (
          <SectionHead
            eyebrow={t('section.resume.eyebrow')}
            title={t('section.resume.title')}
            lede={t('section.resume.lede')}
          />
        ) : null}

        <div className="resume">
          <div className="resume__col">
            <h3 className="resume__heading" data-reveal>
              {t('resume.education')}
            </h3>
            {education.map((entry, index) => {
              const period = [entry.start, entry.end].filter(Boolean).join(' — ');
              return (
                <Reveal className="resume__item" key={entry.id} delay={index * 60}>
                  <div className="resume__top">
                    <h4 className="resume__title">{L(entry.degree)}</h4>
                    {L(entry.status) ? <span className="badge">{L(entry.status)}</span> : null}
                  </div>
                  {L(entry.institution) ? <p className="resume__org">{L(entry.institution)}</p> : null}
                  {period ? <p className="resume__period">{n(period)}</p> : null}
                  {L(entry.description) ? <p className="resume__text">{L(entry.description)}</p> : null}
                </Reveal>
              );
            })}
          </div>

          <div className="resume__col">
            <h3 className="resume__heading" data-reveal>
              {t('resume.experience')}
            </h3>
            {experience.map((entry, index) => (
              <Reveal className="resume__item" key={entry.id} delay={index * 60}>
                <div className="resume__top">
                  <h4 className="resume__title">{L(entry.role)}</h4>
                </div>
                {L(entry.org) ? <p className="resume__org">{L(entry.org)}</p> : null}
                {L(entry.period) ? <p className="resume__period">{L(entry.period)}</p> : null}
                {L(entry.description) ? <p className="resume__text">{L(entry.description)}</p> : null}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ services */

export function ServicesSection() {
  const { t, L, n } = useI18n();
  const { data } = useContent();
  const services = data.services || [];

  return (
    <section className="section section--services" id="services">
      <div className="shell">
        <SectionHead
          eyebrow={t('section.services.eyebrow')}
          title={t('section.services.title')}
          lede={t('section.services.lede')}
        />

        <div className="services">
          {services.map((service, index) => {
            const Icon = serviceIcon(service.icon);
            return (
              <Reveal className="service" key={service.id} delay={index * 50}>
                <span className="service__index">{n(String(index + 1).padStart(2, '0'))}</span>
                <span className="service__icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3 className="service__title">{L(service.title)}</h3>
                <p className="service__text">{L(service.text)}</p>
              </Reveal>
            );
          })}
        </div>

        <p className="section__note" data-reveal>
          {t('services.note')}
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- testimonials */

export function TestimonialsSection() {
  const { t, L } = useI18n();
  const { data } = useContent();
  const items = (data.testimonials || []).filter((item) => item.published !== false);
  if (!items.length) return null;

  return (
    <section className="section section--testimonials" id="testimonials">
      <div className="shell">
        <SectionHead
          eyebrow={t('section.testimonials.eyebrow')}
          title={t('section.testimonials.title')}
          lede={t('section.testimonials.lede')}
        />
        <div className="testimonials">
          {items.map((item, index) => (
            <Reveal className="testimonial" key={item.id} delay={index * 60}>
              <blockquote className="testimonial__quote">{L(item.quote)}</blockquote>
              <footer className="testimonial__foot">
                {item.avatar ? <img className="testimonial__avatar" src={item.avatar} alt="" loading="lazy" /> : null}
                <div>
                  <cite className="testimonial__name">{item.name}</cite>
                  {L(item.role) ? <span className="testimonial__role">{L(item.role)}</span> : null}
                </div>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- contact */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ compact = false, hideHead = false }) {
  const { t, L, n, lang } = useI18n();
  const { data } = useContent();
  const profile = data.profile || {};
  const socials = profile.socials || [];

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const update = (key) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = t('contact.form.invalidName');
    if (!EMAIL_RE.test(form.email.trim())) next.email = t('contact.form.invalidEmail');
    if (form.subject.trim().length < 2) next.subject = t('contact.form.invalidSubject');
    if (form.message.trim().length < 5) next.message = t('contact.form.invalidMessage');
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('sending');
    try {
      await api.post('/api/contact', { ...form, locale: lang });
      setForm({ name: '', email: '', subject: '', message: '' });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className={`section section--contact ${compact ? 'section--contact-compact' : ''}`} id="contact">
      <div className="shell">
        <div className="contact">
          <div className="contact__intro" data-reveal>
            {hideHead ? null : (
              <>
                <Pill>{t('section.contact.eyebrow')}</Pill>
                <h2 className="contact__title">{t('section.contact.title')}</h2>
                <p className="contact__lede">{t('section.contact.lede')}</p>
              </>
            )}

            <ul className="contact__list">
              {profile.email ? (
                <li>
                  <span className="contact__icon" aria-hidden="true">
                    <Mail />
                  </span>
                  <div>
                    <span className="contact__label">{t('contact.email')}</span>
                    <a href={`mailto:${profile.email}`} dir="ltr">
                      {profile.email}
                    </a>
                  </div>
                </li>
              ) : null}
              {profile.phone ? (
                <li>
                  <span className="contact__icon" aria-hidden="true">
                    <Phone />
                  </span>
                  <div>
                    <span className="contact__label">{t('contact.phone')}</span>
                    <a href={`tel:+98${String(profile.phone).replace(/^0/, '')}`} dir="ltr">
                      {n(profile.phone)}
                    </a>
                  </div>
                </li>
              ) : null}
            </ul>

            <ul className="contact__socials" aria-label={t('contact.social')}>
              {socials.map((social) => {
                const Icon = socialIcon(social.id);
                return (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target={social.url.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer noopener"
                    >
                      <Icon />
                      <span>{social.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <Reveal className="contact__form-wrap" delay={80}>
            {status === 'sent' ? (
              <div className="contact__success" role="status">
                <span className="contact__success-icon" aria-hidden="true">
                  <Check />
                </span>
                <p>{t('contact.form.success')}</p>
                <ActionButton variant="ghost" onClick={() => setStatus('idle')}>
                  {t('action.send')}
                </ActionButton>
              </div>
            ) : (
              <form className="cform" onSubmit={submit} noValidate>
                <div className="cform__row">
                  <label className="field">
                    <span className="field__label">{t('contact.form.name')}</span>
                    <input
                      className={`field__input ${errors.name ? 'is-invalid' : ''}`}
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder={t('contact.form.namePh')}
                      value={form.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                      required
                    />
                    {errors.name ? (
                      <span className="field__error" id="err-name">
                        {errors.name}
                      </span>
                    ) : null}
                  </label>

                  <label className="field">
                    <span className="field__label">{t('contact.form.email')}</span>
                    <input
                      className={`field__input ${errors.email ? 'is-invalid' : ''}`}
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder={t('contact.form.emailPh')}
                      value={form.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      required
                    />
                    {errors.email ? (
                      <span className="field__error" id="err-email">
                        {errors.email}
                      </span>
                    ) : null}
                  </label>
                </div>

                <label className="field">
                  <span className="field__label">{t('contact.form.subject')}</span>
                  <input
                    className={`field__input ${errors.subject ? 'is-invalid' : ''}`}
                    type="text"
                    name="subject"
                    placeholder={t('contact.form.subjectPh')}
                    value={form.subject}
                    onChange={update('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'err-subject' : undefined}
                    required
                  />
                  {errors.subject ? (
                    <span className="field__error" id="err-subject">
                      {errors.subject}
                    </span>
                  ) : null}
                </label>

                <label className="field">
                  <span className="field__label">{t('contact.form.message')}</span>
                  <textarea
                    className={`field__input field__input--area ${errors.message ? 'is-invalid' : ''}`}
                    name="message"
                    rows={5}
                    placeholder={t('contact.form.messagePh')}
                    value={form.message}
                    onChange={update('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                    required
                  />
                  {errors.message ? (
                    <span className="field__error" id="err-message">
                      {errors.message}
                    </span>
                  ) : null}
                </label>

                <div className="cform__foot">
                  <ActionButton type="submit" variant="primary" disabled={status === 'sending'}>
                    {status === 'sending' ? t('action.sending') : t('action.send')}
                  </ActionButton>
                  <p className="cform__note">
                    {status === 'error' ? t('contact.form.error') : t('contact.inboxNote')}
                    {profile.email ? (
                      <>
                        {' '}
                        <a href={`mailto:${profile.email}`}>{t('contact.mailFallback')}</a>
                      </>
                    ) : null}
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- pieces */

export function ProjectStrip({ projects, categoryLabel, title }) {
  const { t, path, lang, n } = useI18n();
  return (
    <section className="section section--projects" id="projects">
      <div className="shell">
        <SectionHead
          eyebrow={t('section.projects.eyebrow')}
          title={title || t('section.projects.title')}
          lede={t('section.projects.lede')}
        >
          <ArrowLink to={path('projects')}>{t('action.viewAll')}</ArrowLink>
        </SectionHead>

        <div className="pgrid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              categoryLabel={categoryLabel(project.category)}
              lang={lang}
              n={n}
              t={t}
              path={path}
              featured={index === 0}
            />
          ))}
        </div>

        <p className="section__note" data-reveal>
          {t('projects.demoNote')}
        </p>
      </div>
    </section>
  );
}


