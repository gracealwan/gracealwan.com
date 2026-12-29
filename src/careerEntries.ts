import bloomberg from './assets/images/logos/bloomberg.svg';
import cppcon from './assets/images/logos/cppcon.webp';
import goblins from './assets/images/logos/goblins.webp';
import microsoft from './assets/images/logos/microsoft.svg';
import rex from './assets/images/logos/rex.webp';
import snap from './assets/images/logos/snap.svg';
import stanford from './assets/images/logos/stanford.svg';

// Everything on the Career page, newest first within each tab.
export interface CareerEntry {
  title: string;
  organization?: string;
  place?: string;
  dates: string;
  badge?: string;
  logo?: string;
  // A plain black logo, flipped to white in dark mode.
  blackLogo?: boolean;
  bullets?: readonly string[];
  link?: { text: string; href: string };
}

interface CareerTab {
  // Career.module.css pairs each id with its panel.
  id: 'experience' | 'education' | 'speaking' | 'volunteering';
  name: string;
  entries: readonly CareerEntry[];
}

const EXPERIENCE: readonly CareerEntry[] = [
  { title: 'To Be Announced!', dates: 'Jan 2027' },
  {
    title: 'Founding Product Engineer',
    organization: 'Goblins',
    logo: goblins,
    place: 'New York',
    dates: 'Jan 2026 - Jul 2026',
    badge: 'Seed Startup',
    bullets: [
      'AI math tutoring platform with multimodal AI integration serving thousands of students. TypeScript monorepo, Effect backend, Zero client sync, SST managed infrastructure.',
      'Owned conversion and activation PLG motions, 4x-ing our conversion rate in 3 months.',
      'Conducted 20+ user interviews weekly, and implemented our own AB testing and event framework to make data-informed product decisions.',
      'Created and maintained agent automations for metrics and user outreach reporting.',
      'Implemented AI reasoning over student work to produce assignment summaries with dynamically generated frontends.',
      'Managed customer relationships, seeking out feedback and delivering instant product support.',
    ],
  },
  {
    title: 'Software Engineer',
    organization: 'Bloomberg',
    logo: bloomberg,
    blackLogo: true,
    place: 'New York',
    dates: 'Aug 2023 - Jan 2026',
    bullets: [
      'Built and maintained a complex, distributed React application and workflow orchestration platform for on-prem internal compute provisioning, contributing across the stack in React, TypeScript, Go, and Python.',
      'Served as the UX and product point-person for the internal developer org, leading user research, interaction design, and product planning in addition to core engineering responsibilities.',
      'Led end-to-end project execution from discovery and UX design through implementation, balancing technical constraints with usability and scalability.',
      'Regularly delivered internal talks on how the team leverages UX design to build developer-friendly tools.',
      'Led the org’s Women in Tech community group, hosting mentorship programs, tech talks, and networking events.',
      'Participated heavily in the entry-level recruiting effort, traveling on campus and to conferences to conduct in-person interviews and represent the company.',
    ],
  },
  {
    title: 'Software Engineering Intern',
    organization: 'Snap Inc.',
    logo: snap,
    place: 'New York',
    dates: 'Jun 2022 - Sep 2022',
    bullets: [
      'Designed, developed, and shipped growth-interaction features on the Android platform.',
      'Conducted AB testing, collected usage data, and led launch candidate discussions with experiment results.',
    ],
  },
  {
    title: 'Frontend Engineer Intern',
    organization: 'REX',
    logo: rex,
    dates: 'Sep 2020 - Dec 2020',
    bullets: [
      'Rapidly learned and began contributing as a website developer on the Product team, with extensive use of React, Material UI, JavaScript, and JSX, as well as legacy work in CSS.',
      'Redesigned web components, with ownership over a new navigation system (from design to implementation) and the Rextionary101 page, a glossary and marketing/SEO effort.',
    ],
  },
  {
    title: 'Explore Intern',
    organization: 'Microsoft',
    logo: microsoft,
    dates: 'Jun 2020 - Sep 2020',
    bullets: [
      'Interned with the Azure Front Door team, under the Cloud & AI organization.',
      'Engineered a service to communicate with and maintain Microsoft’s Azure cloud servers in a safe, easy, and auditable manner, working extensively with C#, git, and Microsoft’s large code base.',
      'Learned a great deal about cloud computing and networking, and gained both Developer and Program Manager experience through the Explore program.',
      'Participated enthusiastically in the Women at Microsoft community and created an intern-led initiative about mental health in the workplace.',
    ],
  },
];

const EDUCATION: readonly CareerEntry[] = [
  {
    title: 'Master of Science, Computer Science',
    organization: 'Stanford University',
    logo: stanford,
    dates: 'May 2021 - May 2023',
  },
  {
    title: 'Bachelor’s degree, Computer Science',
    organization: 'Stanford University',
    logo: stanford,
    dates: '2018 - 2022',
  },
];

const SPEAKING: readonly CareerEntry[] = [
  {
    title: 'Engineers are Users Too: A Case Study in Design Thinking for Infrastructure',
    organization: 'CppCon 2025',
    logo: cppcon,
    dates: 'Sep 2025',
    bullets: [
      'Developers interact with systems every day through UIs, APIs, CLIs, error messages, and more. That’s experience.',
      'Treating it as a design problem isn’t “extra”. It’s how we ship faster, reduce errors, and build tools people love to use.',
      'Learning a simple UX framework can become a career superpower for engineers.',
    ],
    link: { text: 'Watch the talk', href: 'https://www.youtube.com/watch?v=oe_Lke3zaBY' },
  },
];

const VOLUNTEERING: readonly CareerEntry[] = [
  {
    title: 'NYC Admissions Interviewer & Outreach Committee Member',
    organization: 'Stanford University',
    logo: stanford,
    dates: 'Aug 2026 - Present',
    bullets: [
      'Conducts interviews for undergraduate admission to Stanford University for the NYC Metro area.',
      'Recruits fellow alumni to participate in our high school mentorship, speaking, and more.',
    ],
  },
  {
    title: 'NYC Alumni Event Coordinator',
    organization: 'Stanford University',
    logo: stanford,
    dates: 'Mar 2026 - Present',
    bullets: ['Hosts, manages, and markets events for Stanford Alumni in New York.'],
  },
];

export const careerTabs: readonly CareerTab[] = [
  { id: 'experience', name: 'Experience', entries: EXPERIENCE },
  { id: 'education', name: 'Education', entries: EDUCATION },
  { id: 'speaking', name: 'Speaking', entries: SPEAKING },
  { id: 'volunteering', name: 'Volunteering', entries: VOLUNTEERING },
];
