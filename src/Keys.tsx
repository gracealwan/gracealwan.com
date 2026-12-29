import * as styles from './Keys.module.css';

interface KeysProps {
  text: string;
}

// A page title in the keycap font, one unbroken word at a time.
export default function Keys({ text }: KeysProps) {
  return (
    <h1 className={styles.keys} aria-label={text}>
      {text.split(' ').map((word) => (
        <span key={word} className={styles.word} aria-hidden="true">
          {word}
        </span>
      ))}
    </h1>
  );
}
