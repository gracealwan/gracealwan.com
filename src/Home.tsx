import DiveArrow from './DiveArrow';
import * as styles from './Home.module.css';
import Pool from './Pool';
import { followLink } from './router';
import Title from './Title';

const NAME = 'Grace Alwan';

export default function Home() {
  return (
    <main className={styles.home} style={{ '--title-entrance-steps': NAME.length }}>
      <Title text={NAME} variant="hero" />
      <a href="/about" className={styles.cta} onClick={followLink}>
        Let’s dive in
        <DiveArrow className={styles.arrow} />
      </a>
      <Pool />
    </main>
  );
}
