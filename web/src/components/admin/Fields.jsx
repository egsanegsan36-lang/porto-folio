import { useRef, useState } from 'react';
import { api } from '../../lib/api.js';
import { Plus, Trash } from '../Icons.jsx';

/* --------------------------------------------------------------- fields */

function Label({ field, lang }) {
  return (
    <span className="afield__label">
      {field.label?.[lang] || field.label?.en}
      {field.required ? <span className="afield__req">*</span> : null}
    </span>
  );
}

function Hint({ field, lang }) {
  if (!field.hint) return null;
  return <span className="afield__hint">{field.hint?.[lang] || field.hint?.en}</span>;
}

function ImageInput({ value, onChange, multiple = false, lang }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const list = multiple ? value || [] : value ? [value] : [];

  const pick = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (!files.length) return;
    setBusy(true);
    setError('');
    try {
      const urls = [];
      for (const file of files) {
        const uploaded = await api.upload(file);
        urls.push(uploaded.url);
      }
      onChange(multiple ? [...(value || []), ...urls] : urls[0]);
    } catch (uploadError) {
      setError(
        lang === 'fa'
          ? 'بارگذاری انجام نشد (فقط تصویر تا ۸ مگابایت).'
          : 'Upload failed (images up to 8 MB only).'
      );
    } finally {
      setBusy(false);
    }
  };

  const removeAt = (index) => {
    if (multiple) onChange((value || []).filter((_, i) => i !== index));
    else onChange('');
  };

  return (
    <div className="uploader">
      <div className="uploader__list">
        {list.map((url, index) => (
          <div className="uploader__thumb" key={`${url}-${index}`}>
            <img src={url} alt="" />
            <button type="button" className="uploader__remove" onClick={() => removeAt(index)} aria-label="remove">
              <Trash />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="btn btn--ghost btn--sm"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
      >
        <Plus />
        {busy ? (lang === 'fa' ? 'در حال بارگذاری…' : 'Uploading…') : lang === 'fa' ? 'انتخاب تصویر' : 'Choose image'}
      </button>
      <input ref={inputRef} type="file" accept="image/*" multiple={multiple} hidden onChange={pick} />
      {error ? <span className="afield__error">{error}</span> : null}
    </div>
  );
}

function PairsInput({ value, onChange, lang }) {
  const rows = value || [];
  const update = (index, key, next) => {
    const copy = rows.map((row, i) => (i === index ? { ...row, [key]: next } : row));
    onChange(copy);
  };
  return (
    <div className="pairs">
      {rows.map((row, index) => (
        <div className="pairs__row" key={index}>
          <input
            className="field__input"
            value={row.label || ''}
            placeholder={lang === 'fa' ? 'نام' : 'Label'}
            onChange={(event) => update(index, 'label', event.target.value)}
          />
          <input
            className="field__input"
            dir="ltr"
            value={row.url || ''}
            placeholder="https://"
            onChange={(event) => update(index, 'url', event.target.value)}
          />
          <button
            type="button"
            className="iconbtn iconbtn--ghost"
            onClick={() => onChange(rows.filter((_, i) => i !== index))}
            aria-label="remove"
          >
            <Trash />
          </button>
        </div>
      ))}
      <button type="button" className="btn btn--ghost btn--sm" onClick={() => onChange([...rows, { label: '', url: '' }])}>
        <Plus />
        {lang === 'fa' ? 'افزودن لینک' : 'Add link'}
      </button>
    </div>
  );
}

/** Renders one schema field with the right control for its type. */
export function Field({ field, value, onChange, lang }) {
  const type = field.type;

  if (type === 'i18n' || type === 'i18n-textarea') {
    const textarea = type === 'i18n-textarea';
    return (
      <div className="afield">
        <Label field={field} lang={lang} />
        <div className="afield__pair">
          <div className="afield__lang">
            <span>فارسی</span>
            {textarea ? (
              <textarea
                className="field__input field__input--area"
                dir="rtl"
                rows={3}
                value={value?.fa || ''}
                onChange={(event) => onChange({ ...(value || {}), fa: event.target.value })}
              />
            ) : (
              <input
                className="field__input"
                dir="rtl"
                value={value?.fa || ''}
                onChange={(event) => onChange({ ...(value || {}), fa: event.target.value })}
              />
            )}
          </div>
          <div className="afield__lang">
            <span>English</span>
            {textarea ? (
              <textarea
                className="field__input field__input--area"
                dir="ltr"
                rows={3}
                value={value?.en || ''}
                onChange={(event) => onChange({ ...(value || {}), en: event.target.value })}
              />
            ) : (
              <input
                className="field__input"
                dir="ltr"
                value={value?.en || ''}
                onChange={(event) => onChange({ ...(value || {}), en: event.target.value })}
              />
            )}
          </div>
        </div>
        <Hint field={field} lang={lang} />
      </div>
    );
  }

  if (type === 'i18n-lines') {
    const asText = (input) => (Array.isArray(input) ? input.join('\n\n') : input || '');
    const asArray = (input) =>
      String(input)
        .split(/\n\s*\n/)
        .map((part) => part.trim())
        .filter(Boolean);
    return (
      <div className="afield">
        <Label field={field} lang={lang} />
        <div className="afield__pair">
          <div className="afield__lang">
            <span>فارسی</span>
            <textarea
              className="field__input field__input--area"
              dir="rtl"
              rows={6}
              value={asText(value?.fa)}
              onChange={(event) => onChange({ ...(value || {}), fa: asArray(event.target.value) })}
            />
          </div>
          <div className="afield__lang">
            <span>English</span>
            <textarea
              className="field__input field__input--area"
              dir="ltr"
              rows={6}
              value={asText(value?.en)}
              onChange={(event) => onChange({ ...(value || {}), en: asArray(event.target.value) })}
            />
          </div>
        </div>
        <Hint field={field} lang={lang} />
      </div>
    );
  }

  if (type === 'boolean') {
    return (
      <label className="afield afield--check">
        <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} />
        <span>{field.label?.[lang] || field.label?.en}</span>
      </label>
    );
  }

  if (type === 'select') {
    return (
      <div className="afield">
        <Label field={field} lang={lang} />
        <select className="field__input" value={value || ''} onChange={(event) => onChange(event.target.value)}>
          {(field.options || []).map((option) => (
            <option key={option.id} value={option.id}>
              {option[lang] || option.en}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="afield">
        <Label field={field} lang={lang} />
        <input
          className="field__input"
          value={(value || []).join(', ')}
          onChange={(event) =>
            onChange(
              event.target.value
                .split(',')
                .map((part) => part.trim())
                .filter(Boolean)
            )
          }
        />
        <Hint field={field} lang={lang} />
      </div>
    );
  }

  if (type === 'image') {
    return (
      <div className="afield">
        <Label field={field} lang={lang} />
        <ImageInput value={value} onChange={onChange} lang={lang} />
      </div>
    );
  }

  if (type === 'images') {
    return (
      <div className="afield">
        <Label field={field} lang={lang} />
        <ImageInput value={value} onChange={onChange} multiple lang={lang} />
      </div>
    );
  }

  if (type === 'pairs') {
    return (
      <div className="afield">
        <Label field={field} lang={lang} />
        <PairsInput value={value} onChange={onChange} lang={lang} />
        <Hint field={field} lang={lang} />
      </div>
    );
  }

  return (
    <div className="afield">
      <Label field={field} lang={lang} />
      <input
        className="field__input"
        dir={type === 'url' || type === 'slug' ? 'ltr' : undefined}
        value={value || ''}
        onChange={(event) => onChange(event.target.value)}
      />
      <Hint field={field} lang={lang} />
    </div>
  );
}

/** Build an empty record that matches the schema. */
export function emptyRecord(fields) {
  const record = {};
  for (const field of fields) {
    switch (field.type) {
      case 'i18n':
      case 'i18n-textarea':
        record[field.key] = { fa: '', en: '' };
        break;
      case 'i18n-lines':
        record[field.key] = { fa: [], en: [] };
        break;
      case 'boolean':
        record[field.key] = false;
        break;
      case 'list':
      case 'images':
      case 'pairs':
        record[field.key] = [];
        break;
      case 'select':
        record[field.key] = field.options?.[0]?.id || '';
        break;
      default:
        record[field.key] = '';
    }
  }
  return record;
}
