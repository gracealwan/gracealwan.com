// Every page on the site, in menu order. webpack.config.js also reads this list to emit
// one HTML file per page, so a direct visit to /about works; keep it free of imports.
export const pages = [
  { path: '/', name: 'Home' },
  { path: '/about', name: 'About' },
  { path: '/career', name: 'Career' },
  { path: '/fitness', name: 'Fitness' },
  { path: '/writing', name: 'Writing' },
  { path: '/contact', name: 'Contact' },
] as const;

export type Page = (typeof pages)[number];
export type PagePath = Page['path'];

const SITE_TITLE = 'Grace Alwan - Engineer, Community Builder, Fitness Instructor, Performer';

export function pageTitle({ path, name }: Page) {
  return path === '/' ? SITE_TITLE : `${name} - Grace Alwan`;
}
