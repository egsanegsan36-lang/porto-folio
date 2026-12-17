import { useEffect } from 'react';
import { useI18n } from './i18n.jsx';

const setMeta = (attr, key, content) => {
  if (!content) return;
  let node = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!node) {
    node = document.createElement('meta');
    node.setAttribute(attr, key);
    document.head.appendChild(node);
  }
  node.setAttribute('content', content);
};

const setLink = (rel, href, hreflang) => {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let node = document.head.querySelector(selector);
  if (!node) {
    node = document.createElement('link');
    node.setAttribute('rel', rel);
    if (hreflang) node.setAttribute('hreflang', hreflang);
    document.head.appendChild(node);
  }
  node.setAttribute('href', href);
};

/**
 * Per-page metadata: title, description, Open Graph, canonical and hreflang
 * alternates. Keeps both language versions discoverable without a build step.
 */
export function useSeo({ title, description, path = '', image }) {
  const { lang, dir } = useI18n();

  useEffect(() => {
    const origin = window.location.origin;
    const cleanPath = path.replace(/^\//, '');
    const url = `${origin}/${lang}${cleanPath ? `/${cleanPath}` : ''}`;
    const other = lang === 'fa' ? 'en' : 'fa';
    const otherUrl = `${origin}/${other}${cleanPath ? `/${cleanPath}` : ''}`;

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:locale', lang === 'fa' ? 'fa_IR' : 'en_US');
    setMeta('property', 'og:locale:alternate', lang === 'fa' ? 'en_US' : 'fa_IR');
    setMeta('property', 'og:site_name', 'Ehsan Rahro');
    setMeta('name', 'twitter:card', 'summary_large_image');
    if (image) setMeta('property', 'og:image', image.startsWith('http') ? image : `${origin}${image}`);
    setMeta('name', 'language', lang === 'fa' ? 'Persian' : 'English');
    setMeta('name', 'robots', 'index,follow');

    setLink('canonical', url);
    setLink('alternate', url, lang);
    setLink('alternate', otherUrl, other);
    setLink('alternate', url, 'x-default');

    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [title, description, lang, dir, path, image]);
}
