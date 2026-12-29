import * as styles from './Career.module.css';
import { careerTabs, type CareerEntry } from './careerEntries';
import Keys from './Keys';

function EntryCard({ title, organization, place, dates, badge, logo, blackLogo, bullets, link }: CareerEntry) {
  return (
    <li className={styles.card}>
      {logo && (
        <span className={styles.logo}>
          <img
            className={`${styles['logo-image']} ${blackLogo ? styles['logo-black'] : ''}`}
            src={logo}
            alt=""
          />
        </span>
      )}
      <p className={styles.dates}>{dates}</p>
      <h3 className={styles.title}>{title}</h3>
      {organization && (
        <p className={styles.organization}>
          {place ? `${organization}, ${place}` : organization}
          {badge && <span className={styles.badge}>{badge}</span>}
        </p>
      )}
      {bullets && (
        <ul className={styles.bullets}>
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {link && (
        <a className={styles.link} href={link.href}>
          {link.text}
        </a>
      )}
    </li>
  );
}

// The tabs are radio buttons, so the browser owns which one is selected and handles the
// arrow keys. The stylesheet shows the panel that matches the checked one.
export default function Career() {
  return (
    <main className={styles.page}>
      <Keys text="Career" />
      <fieldset className={styles.tabs} aria-label="Career sections">
        {careerTabs.map(({ id, name }, index) => (
          <label key={id} className={styles.tab}>
            <input
              className={styles.radio}
              type="radio"
              name="career-tab"
              value={id}
              defaultChecked={index === 0}
            />
            {name}
          </label>
        ))}
      </fieldset>
      {careerTabs.map(({ id, name, entries }) => (
        <section key={id} className={styles.panel} data-tab={id} aria-label={name}>
          <h2 className={styles['panel-title']}>{name}</h2>
          <ul className={styles.cards}>
            {entries.map((entry) => (
              <EntryCard key={`${entry.title} ${entry.dates}`} {...entry} />
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
