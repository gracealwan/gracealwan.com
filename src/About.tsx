import * as styles from './About.module.css';
import cutout from './assets/images/grace-cutout.webp';
import photo from './assets/images/grace.webp';
import Keys from './Keys';
import Pool from './Pool';

// Four layouts to choose from, picked with /about?option=1 to 4. Only one will stay.
const GREETING = 'Hi! I’m Grace.';
// The keycap font has no curly apostrophe.
const GREETING_KEYS = "Hi! I'm Grace.";
const PHOTO_ALT = 'Grace smiling, sitting with a laptop on her lap';

const INTRO =
  'I am a Product Engineer by day and a fitness instructor by night (and very early mornings!). I moved to NYC right after graduating from Stanford University and haven’t looked back - the city has my heart!';
const ENGINEERING =
  'I began studying Computer Science my freshman year at Stanford (shocker!), and soon found my passion in Human-Computer Interaction. I’m a very people-centered engineer, so my work is heavily influenced by product, UX, psychology, society - all the things that contribute to bringing joy to our lives, rather than detracting from them (if you can’t tell, joy is my north star in life. I’m unashamedly a very happy-go-lucky person!).';
const SWIMMING =
  'Outside of work, athletics and fitness are huge parts of my life. I was a synchronized swimming athlete for 15 years (even competing at World Championships for USA!), and it heavily impacts the way I approach my goals. Swimming for 20 hours a week since I was 10 years-old instilled in me a strong work ethic and insane time-management skills (and great flexibility, which my mom says I should hold onto for the rest of my life), which I’m happy to report are still with me. I retired after my senior year on the Stanford team, but I still sometimes get back in the water in a performance sense (summer ‘26 has been the coolest gig so far - I performed at a charity event at Neil Patrick Harris’ house!).';
const CYCLING =
  'My athlete-identity paved the way for me to become a cycling instructor - a goal I had for 2 years and that I can proudly say I achieved in the fall of 2026! Earlier, I said that joy is my north star in life - come to one of my cycling classes and you’ll see what I mean. It’s the ultimate dance party x intense workout, where I have a ton of fun playing DJ/coach/motivational speaker for my friends and clients.';
const EVERYTHING_ELSE =
  'And if that wasn’t enough, my other passions are food (find me on Beli @gracealwan), reading, traveling, and time with friends. Nice to virtually meet you!';

const AFTER_INTRO = [ENGINEERING, SWIMMING, CYCLING, EVERYTHING_ELSE];
const CHAPTERS = [
  { word: 'Hi!', text: `I’m Grace. ${INTRO}` },
  { word: 'Code', text: ENGINEERING },
  { word: 'Swim', text: SWIMMING },
  { word: 'Spin', text: CYCLING },
  { word: 'Etc.', text: EVERYTHING_ELSE },
];

function Paragraphs({ texts }: { texts: readonly string[] }) {
  return texts.map((text) => <p key={text}>{text}</p>);
}

// 1: the photo is one big keycap beside the text.
function PhotoKey() {
  return (
    <main className={`${styles.page} ${styles.beside}`}>
      <div className={styles['photo-key']}>
        <img src={photo} alt={PHOTO_ALT} />
      </div>
      <div className={styles.prose}>
        <Keys level="h1" text={GREETING_KEYS} />
        <Paragraphs texts={[INTRO, ...AFTER_INTRO]} />
      </div>
    </main>
  );
}

// 2: the home page's pool, with Grace sitting on the edge.
function Poolside() {
  return (
    <main className={styles.poolside}>
      <div className={styles.hero}>
        <div className={styles['hero-text']}>
          <Keys level="h1" text="About" />
          <p className={styles.lead}>{GREETING}</p>
          <p>{INTRO}</p>
        </div>
        <div className={styles.deck}>
          <img className={styles.sitter} src={cutout} alt={PHOTO_ALT} />
        </div>
        <Pool />
      </div>
      <div className={styles.columns}>
        <Paragraphs texts={AFTER_INTRO} />
      </div>
    </main>
  );
}

// 3: a small keycap word starts each part of the story.
function Chapters() {
  return (
    <main className={`${styles.page} ${styles.chapters}`}>
      <img className={styles['photo-small']} src={photo} alt={PHOTO_ALT} />
      <div className={styles['chapter-list']}>
        {CHAPTERS.map(({ word, text }, index) => (
          <section key={word} className={styles.chapter}>
            <Keys level={index === 0 ? 'h1' : 'h2'} text={word} />
            <p>{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}

// 4: no keycaps. A plain title, the photo, and one column of text.
function Plain() {
  return (
    <main className={`${styles.page} ${styles.plain}`}>
      <h1 className={styles.title}>{GREETING}</h1>
      <img className={styles['photo-wide']} src={photo} alt={PHOTO_ALT} />
      <Paragraphs texts={[INTRO, ...AFTER_INTRO]} />
    </main>
  );
}

const OPTIONS = new Map([
  ['1', PhotoKey],
  ['2', Poolside],
  ['3', Chapters],
  ['4', Plain],
]);

export default function About() {
  const Option = OPTIONS.get(new URLSearchParams(location.search).get('option') ?? '') ?? PhotoKey;
  return <Option />;
}
