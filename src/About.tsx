import * as styles from './About.module.css';
import photo from './assets/images/grace.webp';
import Keys from './Keys';
import PhotoKey from './PhotoKey';

const INTRO =
  'I am a Strategic FDE by day and a fitness instructor by night (and very early mornings!). I moved to NYC right after graduating from Stanford University and haven’t looked back - the city has my heart!';
const ENGINEERING =
  'I began studying Computer Science my freshman year at Stanford (shocker!), and soon found my passion in Human-Computer Interaction. I’m a very people-centered engineer, so my work is heavily influenced by product, UX, psychology, society - all the things that contribute to bringing joy to our lives, rather than detracting from them (if you can’t tell, joy is my north star in life. I’m unashamedly a very happy-go-lucky person!).';
const SWIMMING =
  'Outside of work, athletics and fitness are huge parts of my life. I was a synchronized swimming athlete for 15 years (even competing at World Championships for USA!), and it heavily impacts the way I approach my goals. Swimming for 20 hours a week since I was 10 years-old instilled in me a strong work ethic and insane time-management skills (and great flexibility, which my mom says I should hold onto for the rest of my life), which I’m happy to report are still with me. I retired after my senior year on the Stanford team, but I still sometimes get back in the water in a performance sense (summer ‘26 has been the coolest gig so far - I performed at a charity event at Neil Patrick Harris’ house!).';
const CYCLING =
  'My athlete-identity paved the way for me to become a cycling instructor - a goal I had for 2 years and that I can proudly say I achieved in the fall of 2026! Earlier, I said that joy is my north star in life - come to one of my cycling classes and you’ll see what I mean. It’s the ultimate dance party x intense workout, where I have a ton of fun playing DJ/coach/motivational speaker for my friends and clients.';
const EVERYTHING_ELSE =
  'And if that wasn’t enough, my other passions are food (find me on Beli @gracealwan), reading, traveling, and time with friends. Nice to virtually meet you!';

const AFTER_PHOTO = [ENGINEERING, SWIMMING, CYCLING, EVERYTHING_ELSE];

// The photo is framed as one big keycap, to match the keys in the title. It follows the
// intro on phones; wider screens move it beside the text.
export default function About() {
  return (
    <main className={styles.page}>
      <div className={styles.prose}>
        <Keys text="About" />
        <p className={styles.greeting}>Hi! I’m Grace.</p>
        <p>{INTRO}</p>
      </div>
      {/* The size holds the photo's place while it loads. */}
      <PhotoKey
        frameClassName={styles['photo-key']}
        className={styles.photo}
        src={photo}
        width="1000"
        height="1500"
        alt="Grace smiling"
      />
      <div className={styles.prose}>
        {AFTER_PHOTO.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </main>
  );
}
