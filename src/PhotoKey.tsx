import type { ImgHTMLAttributes } from 'react';
import * as styles from './PhotoKey.module.css';

interface PhotoKeyProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  frameClassName?: string | undefined;
}

function show(photo: HTMLImageElement) {
  photo.parentElement?.setAttribute('data-loaded', '');
}

// A photo framed as a keycap. The whole key stays invisible, holding its place, until the
// photo is ready, then fades in. A photo the browser already has shows right away.
export default function PhotoKey({ frameClassName = '', className = '', alt, ...photo }: PhotoKeyProps) {
  return (
    <div className={`${styles.frame} ${frameClassName}`}>
      <img
        {...photo}
        ref={(element) => {
          if (element?.complete && element.naturalWidth > 0) show(element);
        }}
        className={`${styles.photo} ${className}`}
        alt={alt}
        decoding="sync"
        onLoad={(event) => show(event.currentTarget)}
      />
    </div>
  );
}
