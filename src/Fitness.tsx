import { MapPin } from 'lucide-react';
import flexPhoto from './assets/images/fitness-flex.webp';
import laughPhoto from './assets/images/fitness-laugh.webp';
import smilePhoto from './assets/images/fitness-smile.webp';
import ClassTime from './ClassTime';
import * as styles from './Fitness.module.css';
import Keys from './Keys';
import { followLink } from './router';

const INTRO =
  'After 2 years of working towards this goal, I am officially one of New York’s newest fitness instructors. The NY fitness industry is really competitive and really interesting, so ';

const GRIND_HOUSE_CLASSES = [
  { id: 'manhattan', time: 'Cycle: Wednesdays 7am', area: 'MNHTTN', address: '47 W 17th St, New York, NY 10011' },
  { id: 'brooklyn', time: 'Cycle: Mondays 7:30am', area: 'BK', address: '203 Berry St, Brooklyn, NY 11249' },
];

const PHOTOS = [
  { src: smilePhoto, alt: 'Grace smiling with hands on hips' },
  { src: laughPhoto, alt: 'Grace laughing with hands on head' },
  { src: flexPhoto, alt: 'Grace flexing both arms' },
];

// The photos are a loose pile of tilted keycaps. They follow the intro on phones; wide
// screens move them beside the text.
export default function Fitness() {
  return (
    <main className={styles.page}>
      <div className={styles.prose}>
        <Keys text="Fitness" />
        <p className={styles.greeting}>Train with me!</p>
        <p>
          {INTRO}
          <a href="/contact" className={styles.link} onClick={followLink}>
            reach out
          </a>{' '}
          if you’d like to learn more!
        </p>
      </div>
      <div className={styles.photos}>
        {PHOTOS.map(({ src, alt }) => (
          <img key={src} className={styles.photo} src={src} alt={alt} />
        ))}
      </div>
      <div className={styles.prose}>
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
    </main>
  );
}
