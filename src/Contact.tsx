import * as styles from './Contact.module.css';
import CopyButton from './CopyButton';
import Keys from './Keys';
import { socials } from './socials';

const EMAIL = 'contact@gracealwan.com';

export default function Contact() {
  return (
    <main className={styles.page}>
      <Keys text="Contact" />
      <p className={styles.greeting}>Get in contact with me!</p>
      <p>I’m fun to chat with.</p>
      <p className={styles.email}>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <CopyButton text={EMAIL} label="Copy email address" />
      </p>
      <ul className={styles.socials}>
        {socials.map(({ name, url, logo }) => (
          <li key={name}>
            <a href={url} className={styles.social} aria-label={name} title={name} target="_blank" rel="noreferrer">
              <svg className={styles.logo} viewBox="0 0 24 24" aria-hidden="true">
                <path d={logo} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
