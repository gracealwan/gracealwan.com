import { MapPin } from 'lucide-react';
import photo from './assets/images/fitness.webp';
import ClassTime from './ClassTime';
import * as styles from './Fitness.module.css';
import Keys from './Keys';
import PhotoKey from './PhotoKey';
import { followLink } from './router';

const INTRO =
  'After 2 years of training and auditioning all around the city, I am officially one of New York’s newest fitness instructors. The NY fitness industry is really competitive and really interesting, so ';

const GRIND_HOUSE_CLASSES = [
  { id: 'manhattan', time: 'Cycle: Wednesdays 7am', area: 'MNHTTN', address: '47 W 17th St, New York, NY 10011' },
  { id: 'brooklyn', time: 'Cycle: Mondays 7:30am', area: 'BK', address: '203 Berry St, Brooklyn, NY 11249' },
];

// The photo is full length below the text on phones, and beside it on wider screens.
export default function Fitness() {
  return (
    <main className={styles.page}>
      <div className={styles.prose}>
        <Keys text="Fitness" />
        <p>
          {INTRO}
          <a href="/contact" className={styles.link} onClick={followLink}>
            reach out
          </a>{' '}
          if you’d like to learn more!
        </p>
        <p>You can train with me here:</p>
        <section className={styles.studio}>
          <h2>Grind House</h2>
          <ul className={styles.classes}>
            {GRIND_HOUSE_CLASSES.map(({ id, time, area, address }) => (
              <li key={id}>
                <ClassTime id={`address-${id}`} address={address}>
                  {time} <span className={styles.area}>{area}</span>
                  <MapPin className={styles.pin} size="1em" aria-hidden="true" />
                </ClassTime>
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.studio}>
          <h2>Club Studio</h2>
          <p>Coming soon!</p>
        </section>
      </div>
      <PhotoKey
        frameClassName={styles['photo-key']}
        className={styles.photo}
        src={photo}
        width="1000"
        height="1750"
        alt="Grace smiling with arms crossed"
      />
    </main>
  );
}
