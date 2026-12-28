import * as styles from './Title.module.css';

// Each letter is its own key so the entrance can type them in one by one. Indexes are
// positions in the text, so the space between words takes a beat, like hitting the spacebar.
function splitIntoKeys(text: string) {
  return text.split(' ').map((word, wordIndex, words) => {
    const start = words.slice(0, wordIndex).join(' ').length + (wordIndex > 0 ? 1 : 0);
    return { start, keys: [...word].map((letter, offset) => ({ letter, index: start + offset })) };
  });
}

// A clicked or tapped key blips down, launches, does a sideways somersault in the air,
// and lands with a small squash. The jump and the spin are separate animations so the
// spin can whip around from takeoff while the jump eases like gravity.
const FLIP_ID = 'flip';
const FLIP_DURATION_MS = 520;
// Moments in the flip, as fractions of its duration. The crouch is a short blip so the
// launch feels immediate.
const FLIP_TAKEOFF = 0.06;
const FLIP_APEX = 0.4;
const FLIP_LANDING = 0.8;
const FLIP_SETTLE = 0.88;
const FLIP_HEIGHT = '-0.55em';
const FLIP_CROUCH = 'scaleY(0.88)';
const FLIP_LANDING_SQUASH = 'scaleY(0.9)';
const EASE_OUT = 'ease-out';
const EASE_OUT_QUINT = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_IN_QUAD = 'cubic-bezier(0.11, 0, 0.5, 0)';
const EASE_OUT_BACK = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
// Starts fast and eases into the landing; an ease-in start made the flip feel slow.
const SPIN_EASING = 'cubic-bezier(0.25, 0.6, 0.3, 1)';

// Keys squash from their bottom edge (transform-origin in the stylesheet), so the
// crouch and landing do too.
const JUMP_KEYFRAMES: Keyframe[] = [
  { offset: 0, transform: 'translateY(0) scaleY(1)', easing: EASE_OUT },
  { offset: FLIP_TAKEOFF, transform: `translateY(0) ${FLIP_CROUCH}`, easing: EASE_OUT_QUINT },
  { offset: FLIP_APEX, transform: `translateY(${FLIP_HEIGHT}) scaleY(1)`, easing: EASE_IN_QUAD },
  { offset: FLIP_LANDING, transform: 'translateY(0) scaleY(1)', easing: EASE_OUT },
  { offset: FLIP_SETTLE, transform: `translateY(0) ${FLIP_LANDING_SQUASH}`, easing: EASE_OUT_BACK },
  { offset: 1, transform: 'translateY(0) scaleY(1)' },
];

// The half-height shifts spin the key around its center instead of its bottom-edge
// transform-origin. Animating transformOrigin instead would not work with composite
// 'add', which sums origins.
const SPIN_KEYFRAMES: Keyframe[] = [
  { transform: 'translateY(-50%) rotate(0turn) translateY(50%)' },
  { transform: 'translateY(-50%) rotate(1turn) translateY(50%)' },
];

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

// Until a visitor clicks a key, a random one flips on its own as a hint that they can.
// Clicking a key holds the idle flips off for a longer pause.
const IDLE_FIRST_FLIP_MS = 5000;
const IDLE_FLIP_INTERVAL_MS = 5000;
const IDLE_PAUSE_AFTER_CLICK_MS = 10000;

// composite 'add' stacks the flip on the entrance animation's transform instead of
// replacing it, so a flip mid-entrance doesn't snap the key out of its fall.
function flipKey(key: Element) {
  if (matchMedia(REDUCED_MOTION_QUERY).matches) return;
  if (key.getAnimations().some(({ id }) => id === FLIP_ID)) return;
  key.animate(JUMP_KEYFRAMES, { id: FLIP_ID, duration: FLIP_DURATION_MS, composite: 'add' });
  key.animate(SPIN_KEYFRAMES, {
    id: FLIP_ID,
    delay: FLIP_TAKEOFF * FLIP_DURATION_MS,
    duration: (FLIP_LANDING - FLIP_TAKEOFF) * FLIP_DURATION_MS,
    easing: SPIN_EASING,
    composite: 'add',
  });
}

// Returns a function that restarts the countdown, for when a visitor clicks a key.
// Stops for good once the title has left the page.
function flipKeysWhileIdle(title: HTMLHeadingElement) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const flipAfter = (delayMs: number) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!title.isConnected) return;
      // A background tab keeps firing timers but doesn't run animations, so flips
      // would pile up and all play at once when the visitor comes back.
      if (!document.hidden) {
        const keys = title.querySelectorAll(`.${styles.key}`);
        const key = keys[Math.floor(Math.random() * keys.length)];
        if (key) flipKey(key);
      }
      flipAfter(IDLE_FLIP_INTERVAL_MS);
    }, delayMs);
  };
  flipAfter(IDLE_FIRST_FLIP_MS);
  return () => flipAfter(IDLE_PAUSE_AFTER_CLICK_MS);
}

// Keys start paused and invisible; play them once the font is in so a fallback
// face never flashes mid-animation. Reveal on failure too, in the fallback face.
// jsdom (the smoke test) has no FontFaceSet, so reveal right away there.
function playWhenFontLoads(title: HTMLHeadingElement) {
  const reveal = () => {
    title.dataset.fontReady = '';
  };
  if (!('fonts' in document)) {
    reveal();
    return Promise.resolve();
  }
  return document.fonts.load(`1em ${getComputedStyle(title).fontFamily}`, title.ariaLabel ?? '').then(reveal, reveal);
}

// One delegated listener covers every key. The heading owns it, so it goes away with
// the element and needs no cleanup. The idle flips count from when the keys appear.
function setUpTitle(title: HTMLHeadingElement | null) {
  if (!title) return;
  let restartIdleFlips: (() => void) | undefined;
  title.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const key = event.target.closest(`.${styles.key}`);
    if (!key) return;
    restartIdleFlips?.();
    flipKey(key);
  });
  playWhenFontLoads(title).then(() => {
    restartIdleFlips = flipKeysWhileIdle(title);
  });
}

interface TitleProps {
  text: string;
  // `hero` is the home page's name; `page` is smaller and centered.
  variant: 'hero' | 'page';
}

export default function Title({ text, variant }: TitleProps) {
  return (
    <h1 ref={setUpTitle} className={`${styles.title} ${styles[variant]}`} aria-label={text}>
      {splitIntoKeys(text).map(({ start, keys }) => (
        <span key={start} className={styles.word} aria-hidden="true">
          {keys.map(({ letter, index }) => (
            <span key={index} className={styles.key} style={{ '--i': index }}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
