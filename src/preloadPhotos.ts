import fitnessPhoto from './assets/images/fitness.webp';
import aboutPhoto from './assets/images/grace.webp';

// Kept for the life of the site, so the browser holds on to the photos and shows them at once.
const photos: HTMLImageElement[] = [];

// Fetches every page's photo once the first page has loaded, so opening another page from
// the menu never shows an empty frame.
export default function preloadPhotos() {
  addEventListener('load', () => {
    for (const src of [aboutPhoto, fitnessPhoto]) {
      const photo = new Image();
      photo.src = src;
      photos.push(photo);
    }
  });
}
