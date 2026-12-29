import * as styles from './Keys.module.css';

interface KeysProps {
  text: string;
  level: 'h1' | 'h2';
}

// A heading set in the keycap font, one unbroken word at a time.
export default function Keys({ text, level: Heading }: KeysProps) {
  return (
    <Heading className={`${styles.keys} ${Heading === 'h2' ? styles.small : ''}`} aria-label={text}>
      {text.split(' ').map((word) => (
        <span key={word} className={styles.word} aria-hidden="true">
          {word}
        </span>
      ))}
    </Heading>
  );
}
