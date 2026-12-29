export const SUBSTACK_URL = 'https://gracealwan.substack.com/';

export interface Article {
  title: string;
  summary: string;
  url: string;
  date: string;
  image: string | undefined;
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'America/New_York',
});

// Substack links the full-size photo. Its image server resizes on request, so ask for a
// copy sized for the preview (twice the drawn width, for sharp screens).
function previewImage(url: string | null | undefined) {
  return url?.replace(',f_auto', ',w_848,c_limit,f_auto');
}

function parseArticle(item: Element): Article {
  const text = (tag: string) => item.querySelector(tag)?.textContent?.trim() ?? '';
  return {
    title: text('title'),
    summary: text('description'),
    url: text('link'),
    date: dateFormat.format(new Date(text('pubDate'))),
    image: previewImage(item.querySelector('enclosure[type^="image/"]')?.getAttribute('url')),
  };
}

async function fetchArticles() {
  const response = await fetch('/api/feed');
  if (!response.ok) throw new Error(`Feed answered ${response.status}`);
  const feed = new DOMParser().parseFromString(await response.text(), 'application/xml');
  // A page that isn't a feed parses without throwing, so check for the feed itself.
  if (!feed.querySelector('rss > channel')) throw new Error('Not an RSS feed');
  return Array.from(feed.querySelectorAll('item'), parseArticle);
}

let articles: Promise<Article[]> | undefined;

// Newest first, as the feed lists them. Fetched once per visit; a failure is retried the
// next time the page opens.
export function loadArticles() {
  articles ??= fetchArticles().catch((error: unknown) => {
    articles = undefined;
    throw error;
  });
  return articles;
}
