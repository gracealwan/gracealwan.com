import * as styles from './UnderConstruction.module.css';

interface UnderConstructionProps {
  title: string;
}

// Placeholder for pages that aren't written yet.
export default function UnderConstruction({ title }: UnderConstructionProps) {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.body}>Under Construction</p>
    </main>
  );
}
