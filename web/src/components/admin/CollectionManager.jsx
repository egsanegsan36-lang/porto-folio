import { useState } from 'react';
import { api } from '../../lib/api.js';
import { Field, emptyRecord } from './Fields.jsx';
import { ArrowDown, ArrowUp, Check, Close, Pencil, Plus, Trash } from '../Icons.jsx';

const valueTitle = (item, fieldKey, lang) => {
  const value = item?.[fieldKey];
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en || value.fa || '';
};

/**
 * Schema-driven list + editor. The same component manages projects, skills,
 * journey entries, services, education, experience and testimonials, so every
 * collection behaves identically for the owner.
 */
export function CollectionManager({ name, schema, items, lang, copy, onChanged }) {
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const titleOf = (item) => valueTitle(item, schema.titleField, lang) || copy.untitled;

  const startNew = () => {
    setError('');
    setDraft(emptyRecord(schema.fields));
  };

  const startEdit = (item) => {
    setError('');
    setDraft({ ...item });
  };

  const setField = (key, value) => setDraft((current) => ({ ...current, [key]: value }));

  const save = async () => {
    const missing = schema.fields.find((field) => {
      if (!field.required) return false;
      const value = draft[field.key];
      if (value && typeof value === 'object' && !Array.isArray(value)) return !(value.fa || value.en);
      return !value;
    });
    if (missing) {
      setError(copy.required.replace('{field}', missing.label?.[lang] || missing.label?.en));
      return;
    }

    setSaving(true);
    setError('');
    try {
      if (draft.id) await api.put(`/api/admin/items/${name}/${draft.id}`, draft);
      else await api.post(`/api/admin/items/${name}`, draft);
      setDraft(null);
      await onChanged();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(copy.confirmDelete)) return;
    await api.del(`/api/admin/items/${name}/${item.id}`);
    await onChanged();
  };

  const move = async (index, direction) => {
    const next = index + direction;
    if (next < 0 || next >= items.length) return;
    const ids = items.map((item) => item.id);
    [ids[index], ids[next]] = [ids[next], ids[index]];
    await api.post(`/api/admin/items/${name}/reorder`, { ids });
    await onChanged();
  };

  if (draft) {
    return (
      <div className="admin-editor">
        <header className="admin-editor__head">
          <div>
            <span className="admin-eyebrow">{schema.label?.[lang] || schema.label?.en}</span>
            <h2>{draft.id ? copy.editItem : copy.newItem}</h2>
          </div>
          <button type="button" className="iconbtn" onClick={() => setDraft(null)} aria-label={copy.cancel}>
            <Close />
          </button>
        </header>

        <div className="admin-form">
          {schema.fields.map((field) => (
            <Field
              key={field.key}
              field={field}
              value={draft[field.key]}
              onChange={(value) => setField(field.key, value)}
              lang={lang}
            />
          ))}
        </div>

        {error ? <p className="admin-error">{error}</p> : null}

        <div className="admin-editor__foot">
          <button type="button" className="btn btn--primary" onClick={save} disabled={saving}>
            <Check />
            {saving ? copy.saving : copy.save}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => setDraft(null)}>
            {copy.cancel}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-list">
      <header className="admin-list__head">
        <div>
          <span className="admin-eyebrow">{copy.content}</span>
          <h2>{schema.label?.[lang] || schema.label?.en}</h2>
        </div>
        <button type="button" className="btn btn--primary btn--sm" onClick={startNew}>
          <Plus />
          {copy.add}
        </button>
      </header>

      {items.length ? (
        <ul className="admin-rows">
          {items.map((item, index) => (
            <li className="admin-row" key={item.id}>
              <span className="admin-row__num">{String(index + 1).padStart(2, '0')}</span>
              <span className="admin-row__title">
                {titleOf(item)}
                {item.featured ? <span className="badge badge--accent">{copy.featured}</span> : null}
              </span>
              <span className="admin-row__actions">
                <button
                  type="button"
                  className="iconbtn iconbtn--ghost"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label={copy.moveUp}
                >
                  <ArrowUp />
                </button>
                <button
                  type="button"
                  className="iconbtn iconbtn--ghost"
                  onClick={() => move(index, 1)}
                  disabled={index === items.length - 1}
                  aria-label={copy.moveDown}
                >
                  <ArrowDown />
                </button>
                <button type="button" className="iconbtn iconbtn--ghost" onClick={() => startEdit(item)} aria-label={copy.edit}>
                  <Pencil />
                </button>
                <button
                  type="button"
                  className="iconbtn iconbtn--ghost iconbtn--danger"
                  onClick={() => remove(item)}
                  aria-label={copy.delete}
                >
                  <Trash />
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="admin-empty">{copy.emptyList}</p>
      )}
    </div>
  );
}
