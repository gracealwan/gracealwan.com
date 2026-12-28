import Title from './Title';
import * as styles from './UnderConstruction.module.css';

// Placeholder for pages that aren't written yet.
export default function UnderConstruction() {
  return (
    <main className={styles.page}>
      <Title text="Under Construction" variant="page" />
    </main>
  );
}
