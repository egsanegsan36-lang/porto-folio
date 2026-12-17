import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft } from './Icons.jsx';

/* ------------------------------------------------------------- primitives */

export function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  return (
    <Tag
      data-reveal
      className={className}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Pill({ children, tone = 'default', className = '' }) {
  return (
    <span className={`pill pill--${tone} ${className}`}>
      <span className="pill__dot" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHead({ eyebrow, title, lede, align = 'center', id, children }) {
  return (
    <header className={`sec-head sec-head--${align}`} data-reveal>
      {eyebrow ? <Pill>{eyebrow}</Pill> : null}
      <h2 className="sec-head__title" id={id}>
        {title}
      </h2>
      {lede ? <p className="sec-head__lede">{lede}</p> : null}
      {children}
    </header>
  );
}

export function ActionLink({ to, href, variant = 'primary', size, children, className = '', ...rest }) {
  const classes = `btn btn--${variant}${size ? ` btn--${size}` : ''} ${className}`;
  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link className={classes} to={to} {...rest}>
      {children}
    </Link>
  );
}

export function ActionButton({ variant = 'primary', size, children, className = '', ...rest }) {
  return (
    <button className={`btn btn--${variant}${size ? ` btn--${size}` : ''} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function ArrowLink({ to, children, className = '' }) {
  return (
    <Link className={`arrow-link ${className}`} to={to}>
      <span>{children}</span>
      <ArrowLeft className="arrow-link__icon" />
    </Link>
  );
}

/* ------------------------------------------------------------------ meta */

export function pickOption(options, id, lang) {
  const found = (options || []).find((option) => option.id === id);
  return found ? found[lang] || found.en || found.fa : '';
}

export function StatusBadge({ options, id, lang }) {
  const label = pickOption(options, id, lang);
  if (!label) return null;
  return <span className={`status status--${id}`}>{label}</span>;
}

export function TechChips({ items = [], max, className = '' }) {
  const list = max ? items.slice(0, max) : items;
  if (!list.length) return null;
  return (
    <ul className={`chips ${className}`}>
      {list.map((tech) => (
        <li key={tech} className="chip">
          {tech}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ art */

/**
 * Project artwork. When a project has no uploaded cover, a deterministic
 * editorial composition is drawn from CSS instead of a stock photograph.
 */
export function CoverArt({ project, index = 0, className = '' }) {
  const variant = index % 4;
  const ghost = (project?.title?.en || project?.title?.fa || 'ER').trim().split(/\s+/)[0];
  return (
    <div className={`cover cover--v${variant} ${className}`}>
      {project?.cover ? (
        <img className="cover__img" src={project.cover} alt="" loading="lazy" decoding="async" />
      ) : (
        <div className="cover__art" aria-hidden="true">
          <span className="cover__grid" />
          <span className="cover__orb" />
          <span className="cover__ring" />
          <span className="cover__ring cover__ring--2" />
          <span className="cover__ghost">{ghost.slice(0, 14)}</span>
        </div>
      )}
      <span className="cover__sheen" aria-hidden="true" />
    </div>
  );
}

export function ProjectCard({ project, index, categoryLabel, lang, n, t, path, featured = false }) {
  const title = project.title?.[lang] || project.title?.en || project.title?.fa || '';
  const summary = project.summary?.[lang] || project.summary?.en || '';
  return (
    <article className={`pcard ${featured ? 'pcard--wide' : ''}`} data-reveal>
      <Link className="pcard__link" to={path(`projects/${project.slug}`)} aria-label={title}>
        <div className="pcard__media">
          <CoverArt project={project} index={index} />
          <span className="pcard__index">{n(String(index + 1).padStart(2, '0'))}</span>
          <div className="pcard__badges">
            {project.featured ? <span className="badge badge--accent">{t('common.featured')}</span> : null}
            {project.demo ? <span className="badge">{t('common.demo')}</span> : null}
          </div>
        </div>
        <div className="pcard__body">
          <div className="pcard__meta">
            <span className="pcard__cat">{categoryLabel}</span>
            <span className="pcard__year">{n(project.year)}</span>
          </div>
          <h3 className="pcard__title">{title}</h3>
          <p className="pcard__desc">{summary}</p>
          <div className="pcard__foot">
            <TechChips items={project.tech || []} max={3} />
            <span className="pcard__cta">
              {t('action.viewDetails')}
              <ArrowUpRight />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

/* -------------------------------------------------------------- marquee */

export function Marquee({ items = [] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`}>
            {item}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
