// oxlint-disable-next-line no-restricted-imports -- the old page has to stay rendered while it fades out, after the URL has already changed; CSS alone can't hold it.
import { useEffect, useState } from 'react';
import About from './About';
import Contact from './Contact';
import Fitness from './Fitness';
import Home from './Home';
import * as styles from './PageFade.module.css';
import type { Page } from './pages';
import UnderConstruction from './UnderConstruction';
import Writing from './Writing';

const FADE_OUT_MS = 180;

interface PageFadeProps {
  page: Page;
}

function PageContent({ page }: PageFadeProps) {
  if (page.path === '/') return <Home />;
  if (page.path === '/about') return <About />;
  if (page.path === '/fitness') return <Fitness />;
  if (page.path === '/contact') return <Contact />;
  if (page.path === '/writing') return <Writing />;
  return <UnderConstruction title={page.name} />;
}

// Fades the old page out, swaps, then fades the new one in. Going back to the page that
// is still fading out just brings it back.
export default function PageFade({ page }: PageFadeProps) {
  const [shown, setShown] = useState(page);
  const leaving = shown !== page;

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
      <PageContent page={shown} />
    </div>
  );
}
