import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { DICT, LangProvider, pathFor, routeOf } from './i18n';
import { POLICY } from './policy';

const SITE = 'https://mjp-three.vercel.app';

const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mattia Jorgen Prugnoli',
  url: `${SITE}/`,
  image: `${SITE}/propic.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Siena', addressCountry: 'IT' },
  knowsAbout: ['Computer Vision', 'Deep Learning', 'Software Engineering'],
  sameAs: [
    'https://github.com/iTzMattyz',
    'https://www.linkedin.com/in/mattia-jorgen-prugnoli-853169180/',
  ],
};

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** One finished page: the text for search engines, and the tags that describe it. */
export function render(path: string) {
  const { lang, page } = routeOf(path);
  const { meta, hero } = DICT[lang];
  const title = escape(page === 'home' ? meta.title : `${POLICY[lang].title} | Mattia Jorgen Prugnoli`);
  const description = escape(page === 'home' ? meta.description : POLICY[lang].intro);
  const url = SITE + path;

  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="it" href="${SITE}${pathFor('it', page)}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}${pathFor('en', page)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}${pathFor('it', page)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${lang === 'it' ? 'it_IT' : 'en_US'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    page === 'home' &&
      `<script type="application/ld+json">${JSON.stringify({ ...PERSON, jobTitle: hero.role })}</script>`,
  ];

  return {
    lang,
    head: head.filter(Boolean).join('\n    '),
    html: renderToString(
      <StrictMode>
        <LangProvider path={path}>
          <App />
        </LangProvider>
      </StrictMode>
    ),
  };
}
