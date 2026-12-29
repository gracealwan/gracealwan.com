// oxlint-disable-next-line no-restricted-imports -- the old page has to stay rendered while it fades out, after the URL has already changed; CSS alone can't hold it.
import { useEffect, useState, type ComponentType } from 'react';
import About from './About';
import Career from './Career';
import Contact from './Contact';
import Fitness from './Fitness';
import Home from './Home';
import * as styles from './PageFade.module.css';
import type { Page, PagePath } from './pages';
import Writing from './Writing';

const FADE_OUT_MS = 180;

interface PageFadeProps {
  page: Page;
}

const CONTENT: Record<PagePath, ComponentType> = {
  '/': Home,
  '/about': About,
  '/career': Career,
  '/fitness': Fitness,
  '/writing': Writing,
  '/contact': Contact,
};

// Fades the old page out, swaps, then fades the new one in. Going back to the page that
// is still fading out just brings it back.
export default function PageFade({ page }: PageFadeProps) {
  const [shown, setShown] = useState(page);
  const leaving = shown !== page;
  const Content = CONTENT[shown.path];

  useEffect(() => {
    if (!leaving) return undefined;
    const swap = setTimeout(() => setShown(page), FADE_OUT_MS);
    return () => clearTimeout(swap);
  }, [leaving, page]);

  return (
    <div
      className={`${styles.content} ${leaving ? styles.leaving : ''}`}
      style={{ '--duration-page-out': `${FADE_OUT_MS}ms` }}
    >
      <Content />
    </div>
  );
}
