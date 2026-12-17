import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { api } from '../lib/api.js';
import { CollectionManager } from '../components/admin/CollectionManager.jsx';
import { Field } from '../components/admin/Fields.jsx';
import { ActionButton } from '../components/ui.jsx';
import { ArrowUpRight, Check, Mail, Trash } from '../components/Icons.jsx';

const copy = {
  fa: {
    panel: 'مدیریت پورتفولیو',
    lead: 'پروژه‌ها، مهارت‌ها و محتوای سایت را از همین‌جا مدیریت کنید. همه‌چیز در دیتابیس ذخیره می‌شود.',
    loginTitle: 'ورود مدیر',
    loginLead: 'برای مدیریت محتوا وارد شوید.',
    setupTitle: 'ساخت گذرواژه مدیر',
    setupLead: 'اولین بار است که وارد می‌شوید. یک گذرواژه قوی بسازید؛ فقط هش آن ذخیره می‌شود.',
    password: 'گذرواژه',
    confirm: 'تکرار گذرواژه',
    login: 'ورود',
    create: 'ساخت گذرواژه',
    working: 'لطفاً صبر کنید…',
    logout: 'خروج',
    viewSite: 'دیدن سایت',
    wrong: 'گذرواژه درست نیست.',
    mismatch: 'دو گذرواژه یکسان نیستند.',
    short: 'گذرواژه باید حداقل ۸ کاراکتر باشد.',
    generalError: 'انجام نشد؛ دوباره تلاش کنید.',
    save: 'ذخیره',
    saving: 'در حال ذخیره…',
    cancel: 'انصراف',
    add: 'افزودن',
    content: 'محتوا',
    edit: 'ویرایش',
    delete: 'حذف',
    moveUp: 'بالا',
    moveDown: 'پایین',
    editItem: 'ویرایش',
    newItem: 'مورد جدید',
    untitled: '(بدون عنوان)',
    featured: 'منتخب',
    emptyList: 'هنوز موردی اضافه نشده است.',
    required: '«{field}» را کامل کنید.',
    confirmDelete: 'این مورد حذف شود؟ این کار برگشت‌پذیر نیست.',
    saved: 'ذخیره شد.',
    inbox: 'صندوق پیام',
    inboxEmpty: 'پیامی وجود ندارد.',
    reply: 'پاسخ با ایمیل',
    security: 'امنیت',
    securityLead: 'گذرواژه پنل مدیریت را تغییر دهید.',
    current: 'گذرواژه فعلی',
    newPassword: 'گذرواژه جدید',
    update: 'به‌روزرسانی',
    updated: 'گذرواژه به‌روزرسانی شد.',
    profile: 'پروفایل و اطلاعات تماس',
    profileLead: 'این اطلاعات در هدر، صفحه اصلی و بخش تماس استفاده می‌شود.',
    projectsLink: 'دیدن در سایت'
  },
  en: {
    panel: 'Portfolio management',
    lead: 'Manage projects, skills and site content here. Everything is stored in the database.',
    loginTitle: 'Admin login',
    loginLead: 'Sign in to manage the content.',
    setupTitle: 'Create the admin password',
    setupLead: 'This is the first visit. Choose a strong password — only its hash is stored.',
    password: 'Password',
    confirm: 'Confirm password',
    login: 'Sign in',
    create: 'Create password',
    working: 'Please wait…',
    logout: 'Sign out',
    viewSite: 'View site',
    wrong: 'That password is not correct.',
    mismatch: 'The two passwords do not match.',
    short: 'Use at least 8 characters.',
    generalError: 'That did not work — please try again.',
    save: 'Save',
    saving: 'Saving…',
    cancel: 'Cancel',
    add: 'Add new',
    content: 'Content',
    edit: 'Edit',
    delete: 'Delete',
    moveUp: 'Move up',
    moveDown: 'Move down',
    editItem: 'Edit entry',
    newItem: 'New entry',
    untitled: '(untitled)',
    featured: 'Featured',
    emptyList: 'Nothing has been added yet.',
    required: 'Please complete “{field}”.',
    confirmDelete: 'Delete this entry? This cannot be undone.',
    saved: 'Saved.',
    inbox: 'Inbox',
    inboxEmpty: 'No messages yet.',
    reply: 'Reply by email',
    security: 'Security',
    securityLead: 'Change the password for this admin panel.',
    current: 'Current password',
    newPassword: 'New password',
    update: 'Update',
    updated: 'Password updated.',
    profile: 'Profile & contact',
    profileLead: 'These values are used in the header, home page and contact section.',
    projectsLink: 'View on site'
  }
};

export default function Admin() {
  const { lang, path, n, L } = useI18n();
  const c = copy[lang];
  const { reload: reloadPublic } = useContent();

  const [phase, setPhase] = useState('checking');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [busy, setBusy] = useState(false);

  const [overview, setOverview] = useState(null);
  const [schema, setSchema] = useState(null);
  const [tab, setTab] = useState('projects');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex,nofollow');
    document.title = `${c.panel} — EHSAN RAHRO`;
  }, [c.panel]);

  const loadAdmin = useCallback(async () => {
    const [data, schemas] = await Promise.all([
      api.get('/api/admin/overview'),
      api.get('/api/admin/schema')
    ]);
    setOverview(data);
    setSchema(schemas);
  }, []);

  useEffect(() => {
    let alive = true;
    api
      .get('/api/auth/status')
      .then(async (status) => {
        if (!alive) return;
        if (status.authenticated) {
          await loadAdmin();
          if (alive) setPhase('ready');
        } else {
          setPhase(status.needsSetup ? 'setup' : 'login');
        }
      })
      .catch(() => alive && setPhase('login'));
    return () => {
      alive = false;
    };
  }, [loadAdmin]);

  const refresh = async () => {
    await loadAdmin();
    await reloadPublic();
  };

  const submitAuth = async (event) => {
    event.preventDefault();
    setAuthError('');
    if (password.length < 8) {
      setAuthError(c.short);
      return;
    }
    if (phase === 'setup' && password !== confirmPassword) {
      setAuthError(c.mismatch);
      return;
    }
    setBusy(true);
    try {
      if (phase === 'setup') await api.post('/api/auth/setup', { password });
      else await api.post('/api/auth/login', { password });
      await loadAdmin();
      setPassword('');
      setConfirmPassword('');
      setPhase('ready');
    } catch (error) {
      setAuthError(error.status === 401 ? c.wrong : c.generalError);
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await api.post('/api/auth/logout');
    setPhase('login');
    setOverview(null);
  };

  if (phase === 'checking') {
    return (
      <section className="section">
        <div className="shell empty">
          <p>{c.working}</p>
        </div>
      </section>
    );
  }

  if (phase === 'login' || phase === 'setup') {
    return (
      <section className="section admin-auth">
        <div className="shell">
          <form className="authcard" onSubmit={submitAuth}>
            <span className="admin-eyebrow">{c.panel}</span>
            <h1>{phase === 'setup' ? c.setupTitle : c.loginTitle}</h1>
            <p className="authcard__lead">{phase === 'setup' ? c.setupLead : c.loginLead}</p>

            <label className="field">
              <span className="field__label">{c.password}</span>
              <input
                className="field__input"
                type="password"
                autoComplete={phase === 'setup' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoFocus
              />
            </label>

            {phase === 'setup' ? (
              <label className="field">
                <span className="field__label">{c.confirm}</span>
                <input
                  className="field__input"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </label>
            ) : null}

            {authError ? <p className="admin-error">{authError}</p> : null}

            <ActionButton type="submit" variant="primary" disabled={busy}>
              {busy ? c.working : phase === 'setup' ? c.create : c.login}
            </ActionButton>
          </form>
        </div>
      </section>
    );
  }

  if (!overview || !schema) {
    return (
      <section className="section">
        <div className="shell empty">
          <p>{c.working}</p>
        </div>
      </section>
    );
  }

  const collectionKeys = Object.keys(schema.collections);
  const unread = (overview.messages || []).length;

  const tabs = [
    ...collectionKeys.map((key) => ({
      id: key,
      label: schema.collections[key].label
    })),
    { id: 'profile', label: schema.settings.profile.label },
    { id: 'inbox', label: { fa: c.inbox, en: c.inbox }, badge: unread },
    { id: 'security', label: { fa: c.security, en: c.security } }
  ];

  return (
    <section className="section admin">
      <div className="shell">
        <header className="admin__head">
          <div>
            <span className="admin-eyebrow">{c.panel}</span>
            <h1 className="admin__title">{L(overview.profile?.name)}</h1>
            <p className="admin__lead">{c.lead}</p>
          </div>
          <div className="admin__head-actions">
            <Link className="btn btn--ghost btn--sm" to={path()}>
              {c.viewSite}
              <ArrowUpRight />
            </Link>
            <button type="button" className="btn btn--ghost btn--sm" onClick={logout}>
              {c.logout}
            </button>
          </div>
        </header>

        <div className="admin__layout">
          <nav className="admin__nav" aria-label={c.panel}>
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`admin__nav-btn ${tab === item.id ? 'is-on' : ''}`}
                onClick={() => {
                  setTab(item.id);
                  setNotice('');
                }}
                aria-current={tab === item.id ? 'page' : undefined}
              >
                <span>{item.label?.[lang] || item.label?.en}</span>
                {item.badge ? <em className="admin__badge">{n(item.badge)}</em> : null}
              </button>
            ))}
          </nav>

          <div className="admin__main">
            {notice ? <p className="admin-ok">{notice}</p> : null}

            {collectionKeys.includes(tab) ? (
              <CollectionManager
                name={tab}
                schema={schema.collections[tab]}
                items={overview[tab] || []}
                lang={lang}
                copy={c}
                onChanged={async () => {
                  await refresh();
                  setNotice(c.saved);
                }}
              />
            ) : null}

            {tab === 'profile' ? (
              <ProfileEditor
                schema={schema.settings.profile}
                profile={overview.profile}
                lang={lang}
                c={c}
                onSaved={async () => {
                  await refresh();
                  setNotice(c.saved);
                }}
              />
            ) : null}

            {tab === 'inbox' ? (
              <Inbox messages={overview.messages || []} c={c} n={n} onChanged={refresh} />
            ) : null}

            {tab === 'security' ? <Security c={c} onDone={() => setNotice(c.updated)} /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- pieces */

function ProfileEditor({ schema, profile, lang, c, onSaved }) {
  const [draft, setDraft] = useState(profile || {});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const save = async () => {
    setSaving(true);
    setError('');
    try {
      await api.put('/api/admin/settings/profile', draft);
      await onSaved();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-editor">
      <header className="admin-editor__head">
        <div>
          <span className="admin-eyebrow">{c.content}</span>
          <h2>{schema.label?.[lang] || schema.label?.en}</h2>
          <p className="admin__lead">{c.profileLead}</p>
        </div>
      </header>

      <div className="admin-form">
        {schema.fields.map((field) => (
          <Field
            key={field.key}
            field={field}
            value={draft[field.key]}
            onChange={(value) => setDraft((current) => ({ ...current, [field.key]: value }))}
            lang={lang}
          />
        ))}
      </div>

      {error ? <p className="admin-error">{error}</p> : null}

      <div className="admin-editor__foot">
        <button type="button" className="btn btn--primary" onClick={save} disabled={saving}>
          <Check />
          {saving ? c.saving : c.save}
        </button>
      </div>
    </div>
  );
}

function Inbox({ messages, c, n, onChanged }) {
  const remove = async (id) => {
    if (!window.confirm(c.confirmDelete)) return;
    await api.del(`/api/admin/messages/${id}`);
    await onChanged();
  };

  if (!messages.length) return <p className="admin-empty">{c.inboxEmpty}</p>;

  return (
    <ul className="inbox">
      {messages.map((message) => (
        <li className="inbox__item" key={message.id}>
          <div className="inbox__top">
            <div>
              <strong>{message.name}</strong>
              <a href={`mailto:${message.email}`} dir="ltr">
                {message.email}
              </a>
            </div>
            <span className="inbox__date" dir="ltr">
              {new Date(message.created_at).toLocaleString('en-GB')}
            </span>
          </div>
          <h3 className="inbox__subject">{message.subject}</h3>
          <p className="inbox__body">{message.body}</p>
          <div className="inbox__actions">
            <a className="btn btn--ghost btn--sm" href={`mailto:${message.email}?subject=Re: ${message.subject}`}>
              <Mail />
              {c.reply}
            </a>
            <button
              type="button"
              className="iconbtn iconbtn--ghost iconbtn--danger"
              onClick={() => remove(message.id)}
              aria-label={c.delete}
            >
              <Trash />
            </button>
            <span className="inbox__count">{n(messages.length)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Security({ c, onDone }) {
  const [form, setForm] = useState({ current: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (form.password.length < 8) return setError(c.short);
    if (form.password !== form.confirm) return setError(c.mismatch);
    setBusy(true);
    try {
      await api.post('/api/admin/password', { current: form.current, password: form.password });
      setForm({ current: '', password: '', confirm: '' });
      onDone();
    } catch (submitError) {
      setError(submitError.status === 401 ? c.wrong : c.generalError);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="admin-editor" onSubmit={submit}>
      <header className="admin-editor__head">
        <div>
          <span className="admin-eyebrow">{c.security}</span>
          <h2>{c.security}</h2>
          <p className="admin__lead">{c.securityLead}</p>
        </div>
      </header>

      <div className="admin-form">
        <label className="field">
          <span className="field__label">{c.current}</span>
          <input
            className="field__input"
            type="password"
            value={form.current}
            onChange={(event) => setForm({ ...form, current: event.target.value })}
            required
          />
        </label>
        <label className="field">
          <span className="field__label">{c.newPassword}</span>
          <input
            className="field__input"
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />
        </label>
        <label className="field">
          <span className="field__label">{c.confirm}</span>
          <input
            className="field__input"
            type="password"
            value={form.confirm}
            onChange={(event) => setForm({ ...form, confirm: event.target.value })}
            required
          />
        </label>
      </div>

      {error ? <p className="admin-error">{error}</p> : null}

      <div className="admin-editor__foot">
        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy ? c.saving : c.update}
        </button>
      </div>
    </form>
  );
}
