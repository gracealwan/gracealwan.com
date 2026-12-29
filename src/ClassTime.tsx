import { useRef, type PointerEvent, type ReactNode } from 'react';
import * as styles from './ClassTime.module.css';

// Long enough to move the pointer from the class time onto the address.
const CLOSE_DELAY_MS = 150;

interface ClassTimeProps {
  id: string;
  address: string;
  children: ReactNode;
}

function findCard(root: HTMLElement) {
  return root.querySelector<HTMLElement>('[popover]');
}

// A class time that shows its studio's address on hover, or on tap, click or Enter. The
// address is a native popover, so the browser handles closing it on Escape or a tap outside.
export default function ClassTime({ id, address, children }: ClassTimeProps) {
  const closeTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  function open(event: PointerEvent<HTMLDivElement>) {
    // A tap opens it through the button's popovertarget instead.
    if (event.pointerType === 'touch') return;
    clearTimeout(closeTimeout.current);
    const card = findCard(event.currentTarget);
    if (card && !card.matches(':popover-open')) card.showPopover();
  }

  function scheduleClose(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return;
    const card = findCard(event.currentTarget);
    if (!card) return;
    closeTimeout.current = setTimeout(() => {
      if (card.matches(':popover-open')) card.hidePopover();
    }, CLOSE_DELAY_MS);
  }

  return (
    <div className={styles.root} onPointerEnter={open} onPointerLeave={scheduleClose}>
      {/* "show" rather than toggle, so clicking while hovering doesn't close the address. */}
      <button type="button" className={styles.trigger} popovertarget={id} popovertargetaction="show">
        {children}
      </button>
      <div id={id} className={styles.card} popover="auto">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          className={styles.address}
          target="_blank"
          rel="noreferrer"
        >
          {address}
        </a>
      </div>
    </div>
  );
}
