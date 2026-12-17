import { useI18n } from '../lib/i18n.jsx';
import { techIcons } from './TechIcons.jsx';

/**
 * The hero's tool strip. Brand names stay Latin in both languages — that is how
 * they are written in Persian technical writing too — so only the caption above
 * the strip is translated.
 */
const STACK = [
  { id: 'html5', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python' },
  { id: 'react', label: 'React' },
  { id: 'nodedotjs', label: 'Node.js' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'elementor', label: 'Elementor' },
  { id: 'figma', label: 'Figma' },
  { id: 'git', label: 'Git' }
];

export function TechStrip({ className = '' }) {
  const { t } = useI18n();

  return (
    <div className={`techstrip ${className}`.trim()}>
      <span className="techstrip__label">{t('hero.tools')}</span>
      <ul className="techstrip__list">
        {STACK.map(({ id, label }) => {
          const Icon = techIcons[id];
          return (
            <li className="techstrip__item" key={id}>
              <Icon />
              <span>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
