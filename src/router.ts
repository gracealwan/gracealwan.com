import { useSyncExternalStore, type MouseEvent } from 'react';
import { pages, pageTitle, type Page } from './pages';

// Pages switch in place rather than reloading, so the menu stays on screen and its
// selection can animate. The URL is the only state; the browser's history owns it.
const NAVIGATE_EVENT = 'site:navigate';

// Falls back to Home for an unknown path. Ignores a trailing slash.
function currentPage(): Page {
  const path = location.pathname.replace(/\/$/, '') || '/';
  return pages.find((page) => page.path === path) ?? pages[0];
}

function subscribe(onChange: () => void) {
  const update = () => {
    document.title = pageTitle(currentPage());
    onChange();
  };
  addEventListener('popstate', update);
  addEventListener(NAVIGATE_EVENT, update);
  return () => {
    removeEventListener('popstate', update);
    removeEventListener(NAVIGATE_EVENT, update);
  };
}

export function usePage() {
  return useSyncExternalStore(subscribe, currentPage);
}

// Click handler for links between pages. Modified clicks (new tab, new window) are left
// to the browser.
export function followLink(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const { href } = event.currentTarget;
  if (href === location.href) return;
  history.pushState(null, '', href);
  dispatchEvent(new Event(NAVIGATE_EVENT));
}
