'use client';

import { useState } from 'react';
import { getDict, type Locale } from '@/lib/i18n';

type Field = 'name' | 'email' | 'subject' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'ok' | 'error';

export default function ContactForm({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});

  function validate(values: Record<Field, string>): Errors {
    const next: Errors = {};
    if (!values.name.trim()) next.name = t.contact.required;
    if (!values.email.trim()) next.email = t.contact.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = t.contact.invalidEmail;
    if (!values.subject.trim()) next.subject = t.contact.required;
    if (values.message.trim().length < 10) next.message = t.contact.tooShort;
    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      subject: String(data.get('subject') || ''),
      message: String(data.get('message') || ''),
      website: String(data.get('website') || ''),
    };

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus('idle');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error('request failed');
      form.reset();
      setStatus('ok');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <p className="form-card__title">{t.contact.formTitle}</p>

      <div className="field-row">
        <div className="field">
          <label className="field__label" htmlFor="cf-name">
            {t.contact.name}
          </label>
          <input
            id="cf-name"
            name="name"
            className="field__input"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
          />
          {errors.name ? (
            <span className="field__error" id="cf-name-error">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="cf-email">
            {t.contact.email}
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            dir="ltr"
            className="field__input"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
          />
          {errors.email ? (
            <span className="field__error" id="cf-email-error">
              {errors.email}
            </span>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="cf-subject">
          {t.contact.subject}
        </label>
        <input
          id="cf-subject"
          name="subject"
          className="field__input"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'cf-subject-error' : undefined}
        />
        {errors.subject ? (
          <span className="field__error" id="cf-subject-error">
            {errors.subject}
          </span>
        ) : null}
      </div>

      <div className="field">
        <label className="field__label" htmlFor="cf-message">
          {t.contact.message}
        </label>
        <textarea
          id="cf-message"
          name="message"
          className="field__area"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
        />
        {errors.message ? (
          <span className="field__error" id="cf-message-error">
            {errors.message}
          </span>
        ) : null}
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'ok' ? (
        <p className="form-status form-status--ok" role="status">
          {t.contact.success}
        </p>
      ) : null}

      {status === 'error' ? (
        <p className="form-status form-status--error" role="alert">
          {t.contact.error}
        </p>
      ) : null}

      <button type="submit" className="btn btn--solid" disabled={status === 'sending'}>
        {status === 'sending' ? t.contact.sending : t.contact.send}
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </button>
    </form>
  );
}
