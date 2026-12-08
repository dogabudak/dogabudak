import {
  AcademicCapIcon,
  DownloadIcon,
  FlagIcon,
  MapIcon,
  OfficeBuildingIcon,
  SparklesIcon,
} from '@heroicons/react/outline';

import FacebookIcon from '../components/Icon/FacebookIcon';
import GithubIcon from '../components/Icon/GithubIcon';
import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import TwitterIcon from '../components/Icon/TwitterIcon';
import heroImage from '../images/header-background.jpg';
import profilepic from '../images/profilepic.jpg';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  Project,
  SkillGroup,
  Social,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Doğa Budak',
  description:
    'Munich-based Full Stack Engineer with a passion for creative coding, gaming, and building useful things for curious minds.',
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Resume: 'resume',
  Projects: 'projects',
  Stats: 'stats',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: 'Doğa Budak',
  eyebrow: 'Senior Software Engineer · Munich, Germany',
  description: (
    <>
      <p>
        A <strong className="font-semibold text-white">Full Stack Software Engineer</strong> with over a decade of
        experience across startups and scaleups. Currently at{' '}
        <strong className="font-semibold text-white">ParcelLab</strong>, building tools that power seamless
        post-purchase customer experiences.
      </p>
      <p className="text-slate-400">
        I love shipping meaningful software, building side projects like games and analytics platforms, and exploring
        how code, design, and human behavior intersect. Off the keyboard you&apos;ll find me biking, parenting, or
        planning my next adventure.
      </p>
    </>
  ),
  actions: [
    {
      href: '/assets/resume.pdf',
      text: 'Download Resume',
      primary: true,
      Icon: DownloadIcon,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Get in Touch',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: (
    <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
      I'm a software engineer with over 10 years of experience building scalable web applications and backend systems.
      I'm passionate about clean code, thoughtful architecture, and creating tools that make a real difference. Outside
      of work, I enjoy game development, exploring new technologies, and spending time with my family.
    </p>
  ),
  aboutItems: [
    {label: 'Location', text: 'Munich, Germany', Icon: MapIcon},
    {label: 'Nationality', text: 'Turkish', Icon: FlagIcon},
    {label: 'Interests', text: 'Game Development, History, Cycling', Icon: SparklesIcon},
    {label: 'Education', text: 'Yıldız Technical University', Icon: AcademicCapIcon},
    {label: 'Employment', text: 'ParcelLab', Icon: OfficeBuildingIcon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Spoken languages',
    skills: [
      {name: 'Turkish', level: 10},
      {name: 'English', level: 9},
      {name: 'German', level: 6},
    ],
  },
  {
    name: 'Frontend development',
    skills: [
      {name: 'React', level: 9},
      {name: 'TypeScript', level: 8},
      {name: 'Tailwind CSS', level: 7},
      {name: 'GraphQL', level: 7},
    ],
  },
  {
    name: 'Backend development',
    skills: [
      {name: 'Node.js', level: 9},
      {name: 'Rust', level: 7},
      {name: 'Golang', level: 6},
    ],
  },
  {
    name: 'Game Development',
    skills: [
      {name: 'Godot', level: 6},
      {name: 'GDScript', level: 6},
      {name: 'Procedural Design', level: 6},
    ],
  },
  {
    name: 'Mobile development',
    skills: [
      {name: 'React Native', level: 8},
      {name: 'Flutter', level: 5},
    ],
  },
];

/**
 * Projects section
 */
export const projects: Project[] = [
  // In progress
  {
    name: 'Piarka',
    description: 'A travel assistant designed for curious solo explorers.',
    status: 'building',
    kind: 'App',
    featured: true,
  },
  {name: '81 Guides', description: 'Tourist info app for all 81 cities in Turkey.', status: 'building', kind: 'App'},
  {
    name: 'Into the Light',
    description: 'A roguelike RPG with procedural dungeons and turn-based combat.',
    status: 'building',
    kind: 'Game',
  },
  {
    name: 'An Unusual Refugee',
    description: 'A battle-royale extraction game on a shared hex-grid planet, for browser and mobile.',
    status: 'building',
    kind: 'Game',
  },
  {
    name: 'P-Trader',
    description: 'A Rust research bot that paper-trades a Bollinger mean-reversion strategy on live crypto prices.',
    status: 'building',
    kind: 'Trading tool',
  },
  {
    name: 'Yeşil Doğa',
    description:
      'A browser extension that shows where a company is from and how sustainable it is. Earnings go to environmental causes.',
    status: 'building',
    kind: 'Browser extension',
  },
  {
    name: 'Body Count',
    description: 'A private, playful app for logging your dating history as collectible cartoon avatars.',
    status: 'building',
    kind: 'App',
  },
  {
    name: 'Territoria',
    description:
      'A multiplayer strategy game for 4–10 friends on a map of 2,000 regions, playable in the browser or on mobile.',
    status: 'building',
    kind: 'Game',
  },

  // Finished
  {
    name: 'unusual_whale_rs',
    description: 'Rust client for the Unusual Whales market-data API, with REST and WebSocket support.',
    status: 'finished',
    kind: 'Rust library',
    href: 'https://github.com/dogabudak/unusual-whales',
  },
  {
    name: 'btcturk_websockets',
    description: "Rust client for BtcTurk's WebSocket API: live tickers, order books and order management.",
    status: 'finished',
    kind: 'Rust library',
    href: 'https://github.com/dogabudak/btcturk_websockets',
  },
  {
    name: 'csvtojson-ts',
    description: 'A TypeScript rewrite of csvtojson: smaller, fully typed, and free of the Bluebird dependency.',
    status: 'finished',
    kind: 'npm package',
    href: 'https://github.com/dogabudak/csvtojson-ts',
  },
  {
    name: 'dogabudak.com',
    description: 'My personal portfolio and playground: the site you are looking at.',
    status: 'finished',
    kind: 'Website',
    href: 'https://dogabudak.com',
  },
  {
    name: 'piarkasoftware.com',
    description: 'Website for Piarka Software, a small studio for experimental tech and games.',
    status: 'finished',
    kind: 'Website',
    href: 'https://piarkasoftware.com',
  },
  {
    name: 'rocket_jwt_auth',
    description: 'JWT bearer-token authentication guard for the Rocket web framework.',
    status: 'finished',
    kind: 'Rust library',
    href: 'https://github.com/dogabudak/rocket_jwt_auth',
  },
];

/**
 * Resume section
 */
export const education: TimelineItem[] = [
  {
    date: 'Mar. 2017 - Jan.2018',
    location: 'Clausthal Technical University, Niedersachsen Germany',
    title: 'M.Sc. Informatik',
    content: <p>Intensive german course and Masters in computer science.</p>,
  },
  {
    date: 'Sep. 2009-Jun.2014 ',
    location: 'Yıldız Technical University, Istanbul Turkey',
    title: 'BSc. Electronics and Comm. Engineering',
    content: <p>Electronics and communication engineering. </p>,
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'July 2022 - Present',
    location: 'ParcelLab',
    title: 'Senior Software Engineer',
    content: (
      <p>
        Leading backend initiatives for post-purchase experiences using Node.js, MongoDB, and AWS (SQS, Lambda). Also
        contribute to architectural planning, mentoring, and technical documentation.
      </p>
    ),
  },
  {
    date: 'July. 2021 - July 2022',
    location: 'Kirinus Health',
    title: 'Fullstack Developer',
    content: <p>Fullstack developer for an online therapy platform, developed with mongodb, golang and flutter.</p>,
  },
  {
    date: 'Aug. 2018 - July 2021',
    location: 'Check24',
    title: 'Fullstack Developer',
    content: (
      <p>
        Fullstack developer for Germany's biggest comparison portal, developed with mongodb and React and typescript.
      </p>
    ),
  },
  {
    date: 'Jan. 2018 - Aug 2018',
    location: 'ProSieben Sat.1',
    title: 'Backend Developer',
    content: <p>Backend engineer for ProSieben online services , developed with mongodb and nodejs and aws lambda.</p>,
  },
  {
    date: 'Aug. 2014 - Mar. 2017',
    location: 'Matriks Bilgi Dagitim Hizmetleri',
    title: 'Backend Developer',
    content: <p>Backend engineer for Stock market data provider, developed with cassandra and nodejs and rustlang.</p>,
  },
];

/**
 * Contact section
 */
const CONTACT_EMAIL = 'dogabudak@gmail.com';
const GITHUB_URL = 'https://github.com/dogabudak';
const INSTAGRAM_URL = 'https://www.instagram.com/budakdoga/';
const MUNICH_MAP_URL = 'https://www.google.com/maps?q=81549,Munich,Germany';

export const contact: ContactSection = {
  headerText: 'Get in touch.',
  description: 'Reach out for collaborations, game dev talk, or tech ideas.',
  items: [
    {
      type: ContactType.Email,
      text: CONTACT_EMAIL,
      href: `mailto:${CONTACT_EMAIL}`,
    },
    {
      type: ContactType.Github,
      text: 'dogabudak',
      href: GITHUB_URL,
    },
    {
      type: ContactType.Instagram,
      text: '@budakdoga',
      href: INSTAGRAM_URL,
    },
    {
      type: ContactType.Location,
      text: '81549, Munich, Germany',
      href: MUNICH_MAP_URL,
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'Github', Icon: GithubIcon, href: GITHUB_URL},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/doga-budak-40635b95'},
  {label: 'Instagram', Icon: InstagramIcon, href: INSTAGRAM_URL},
  {label: 'Twitter', Icon: TwitterIcon, href: 'https://twitter.com/dogabudak'},
  {label: 'Facebook', Icon: FacebookIcon, href: 'https://www.facebook.com/doga.budak.3'},
];
