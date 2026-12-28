import {
  BriefcaseBusiness,
  Dumbbell,
  House,
  Mail,
  PenLine,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import * as styles from './Menu.module.css';
import { pages, type PagePath } from './pages';
import { followLink } from './router';

const ICONS: Record<PagePath, LucideIcon> = {
  '/': House,
  '/about': UserRound,
  '/career': BriefcaseBusiness,
  '/fitness': Dumbbell,
  '/writing': PenLine,
  '/contact': Mail,
};

interface MenuProps {
  currentPath: PagePath;
}

// A floating glass bar. Only the current page shows its label; the stylesheet animates
// the pills from aria-current, so there is no animation state here.
export default function Menu({ currentPath }: MenuProps) {
  return (
    <nav className={styles.menu} aria-label="Main">
      {pages.map(({ path, name }) => {
        const Icon = ICONS[path];
        return (
          <a
            key={path}
            href={path}
            className={styles.item}
            aria-label={name}
            aria-current={path === currentPath ? 'page' : undefined}
            onClick={followLink}
          >
            <Icon className={styles.icon} aria-hidden="true" />
            <span className={styles.label}>
              <span className={styles['label-text']}>{name}</span>
            </span>
            <span className={styles.tooltip}>{name}</span>
          </a>
        );
      })}
    </nav>
  );
}
