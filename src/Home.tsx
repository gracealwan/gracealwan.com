import DiveArrow from './DiveArrow';
import * as styles from './Home.module.css';
import Pool from './Pool';
import { followLink } from './router';
import Title, { TITLE_ENTRANCE_STEPS } from './Title';

export default function Home() {
  return (
    <main className={styles.home} style={{ '--title-entrance-steps': TITLE_ENTRANCE_STEPS }}>
      <Title />
      <a href="/about" className={styles.cta} onClick={followLink}>
        Let’s dive in
        <DiveArrow className={styles.arrow} />
      </a>
      <Pool />
    </main>
  );
}
