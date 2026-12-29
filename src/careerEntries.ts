// Everything on the Career page, newest first within each tab.
export interface CareerEntry {
  title: string;
  organization?: string;
  dates: string;
  badge?: string;
  bullets?: readonly string[];
  link?: { text: string; href: string };
}

interface CareerTab {
  // Career.module.css pairs each id with its panel.
  id: 'experience' | 'education' | 'speaking' | 'volunteering';
  name: string;
  entries: readonly CareerEntry[];
}

export const careerTabs: readonly CareerTab[] = [
  {
    id: 'experience',
    name: 'Experience',
    entries: [{ title: 'Coming soon', dates: 'Jan 2027' }],
  },
  { id: 'education', name: 'Education', entries: [] },
  { id: 'speaking', name: 'Speaking', entries: [] },
  { id: 'volunteering', name: 'Volunteering', entries: [] },
];
