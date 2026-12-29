// Vercel function at /api/feed. Passes along the Substack RSS feed, because Substack
// doesn't let other sites' pages read it directly. Plain JS so Vercel runs it as is.
const FEED_URL = 'https://gracealwan.substack.com/feed';
const TIMEOUT_MS = 8000;

// Vercel's cache answers most visits. A new article shows up about 15 minutes after it is
// published, and the last copy is served while a fresh one loads.
const CACHE = 'public, max-age=0, s-maxage=900, stale-while-revalidate=86400';

// The feed carries every article's full text, which the previews don't need.
const FULL_TEXT = /<content:encoded>[\s\S]*?<\/content:encoded>/g;

export async function GET() {
  try {
    const feed = await fetch(FEED_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!feed.ok) throw new Error(`Substack answered ${feed.status}`);
    const xml = await feed.text();
    return new Response(xml.replace(FULL_TEXT, ''), {
      headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': CACHE },
    });
  } catch (error) {
    return new Response(`Could not load the feed: ${String(error)}`, {
      status: 502,
      headers: { 'Cache-Control': 'no-store' },
    });
  }
}
