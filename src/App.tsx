import { type ChangeEvent, type FormEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Bot,
  Braces,
  Briefcase,
  ChevronDown,
  Code2,
  Coffee,
  Copy,
  Database,
  Download,
  Eye,
  FileCode2,
  FileJson2,
  FileTerminal,
  GraduationCap,
  Github,
  Hash,
  Heart,
  Home,
  Linkedin,
  Lock,
  LogOut,
  Mail,
  Moon,
  Newspaper,
  RotateCcw,
  Save,
  Search,
  Send,
  Sun,
  Terminal,
  Upload,
  X,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GITHUB_USERNAME = 'nakulupp1l';
const LEETCODE_PROFILE_URL = 'https://leetcode.com/u/NcT_sla96/';
const CODE360_PROFILE_URL = 'https://www.naukri.com/code360/profile/N_Tsla';
const CERTIFICATES_URL = 'https://drive.google.com/drive/folders/1QD2NrXfm6UR7JDEYgI1-RQcx_-f04V8W';
const THEME_STORAGE_KEY = 'portfolio-theme-v2';
const PORTFOLIO_STORAGE_KEY = 'portfolio-content-resume-v2';
const ADMIN_SESSION_KEY = 'portfolio-admin-auth';
const ADMIN_ROUTE = '/control-room';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD ?? 'nakul-admin';
const VISITOR_COUNTED_STORAGE_KEY = 'portfolio-visitor-counted-v1';
const VISITOR_COUNT_BASE = 0;
const VISITOR_COUNT_STEP = 5;
const VISITOR_COUNTER_ENDPOINT = 'https://api.counterapi.dev/v1/nakul-portfolio/main-visitor-views';
const GITHUB_CONTRIBUTIONS_ENDPOINT = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const PROJECTS_ROUTE = '/projects';

const profile = {
  name: 'Nakul Uppal',
  initials: 'NU',
  role: 'Project Intern - Associate Software Developer',
  location: 'Jalandhar, Punjab, India',
  email: 'uppalnakul14@gmail.com',
  github: 'https://github.com/nakulupp1l/',
  linkedin: 'https://www.linkedin.com/in/nakuluppal963',
  leetcode: LEETCODE_PROFILE_URL,
  code360: CODE360_PROFILE_URL,
  certificates: CERTIFICATES_URL,
};

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Education', href: '/#education' },
  { label: 'Skills', href: '/#skills' },
  { label: 'GitHub', href: '/#github' },
  { label: 'Projects', href: PROJECTS_ROUTE },
  { label: 'Achievements', href: '/#achievements' },
  { label: 'Contact', href: '/#contact' },
];

const primaryNavItems = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: PROJECTS_ROUTE },
];

const moreNavItems = navItems.filter(
  (item) => !primaryNavItems.some((primary) => primary.href === item.href),
);

const aboutBullets = [
  'Computer Engineering student at Thapar Institute of Engineering and Technology with a 9.24/10 CGPA and expected graduation in 2026.',
  'Project Intern at Oracle CGBU working on Spring Boot configuration microservices, backend workflows, validators, business logic, and JUnit automation.',
  'Built a real-time multiplayer chess platform, an AI code and diagram synchronizer, and ML research pipelines for stress and emotion detection from physiological signals.',
];

const experiences = [
  {
    role: 'Project Intern - Associate Software Developer',
    org: 'Oracle - Communication Global Business Unit',
    period: 'Jan 2026 - Jul 2026',
    logo: 'ORACLE',
    logoSrc: '/oracle-logo.png',
    summary:
      'Contributed to CNSBC Config-Manager, a Spring Boot microservice in Oracle CGBU. Extended configuration elements, handlers, validators, and business logic while optimizing JUnit suites to reach 91% average test coverage.',
    details: [
      'Contributed to CNSBC Config-Manager, a Spring Boot microservices configuration service in Oracle CGBU.',
      'Enhanced backend configuration workflows by extending elements, handlers, validators, and business logic.',
      'Optimized JUnit test suites for validation, CRUD, and business workflows, achieving 91% average test coverage.',
      'Automated configuration parsing, element classification, and template-based JUnit test generation using Python.',
      'Created automation scripts to generate payload/TestUtil files, validate tests, and identify coverage gaps.',
      'Extended custom validation workflows by analyzing handler and validator logic for business-specific JUnit coverage.',
    ],
    stack: ['Java', 'Spring Boot', 'JUnit', 'Python', 'Microservices', 'Swagger/OpenAPI', 'Oracle CGBU'],
  },
  {
    role: 'Machine Learning Research Intern',
    org: 'Thapar Institute of Engineering and Technology - ELC Program',
    period: 'Summer 2025',
    logo: 'TIET',
    logoSrc: '',
    summary:
      'Led a three-member research project on stress and emotion detection from WESAD physiological signals. Preprocessed ECG data, extracted key features, and achieved 87% accuracy with Random Forest against an 85% fine-tuned KNN baseline.',
    details: [
      'Led a team of three in a research project focused on stress and emotion detection from physiological signals using WESAD.',
      'Preprocessed ECG signal data to extract key features for building robust classification models.',
      'Achieved 87% accuracy with Random Forest, outperforming a fine-tuned K-Nearest Neighbors model at 85%.',
      'Evaluated Logistic Regression, CNN, and Bi-LSTM models and presented comparative results to the faculty supervisor.',
    ],
    stack: ['Python', 'ECG Signals', 'WESAD', 'Random Forest', 'KNN', 'CNN', 'Bi-LSTM', 'Scikit-learn'],
  },
];

const education = [
  {
    title: 'BE - Computer Engineering',
    institution: 'Thapar Institute of Engineering and Technology, Patiala',
    period: 'Expected Graduation: 2026',
    summary: 'CGPA: 9.24/10. Core coursework includes DSA, OOP, DBMS, Operating Systems, Computer Networks, and System Design.',
  },
];

const projects = [
  {
    title: 'Real-Time Multiplayer Chess Platform',
    year: '2025',
    description:
      'Full-stack multiplayer chess application built with React, Node.js, Express.js, MongoDB, JWT authentication, Socket.IO room management, persistent sessions, and a C++ move-validation engine compiled to WebAssembly.',
    image:
      'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1200&q=80',
    stack: ['MERN', 'Socket.IO', 'WebAssembly', 'C++', 'JWT'],
    links: { live: '#', github: '#' },
  },
  {
    title: 'AI Code & Diagram Synchronizer',
    year: '2025',
    description:
      'AI web application that analyzes codebases and synchronizes code with architecture diagrams using Flask, Gemini Pro, RAG, FAISS, sentence-transformers, tree-sitter, Mermaid.js, Docker, and Hugging Face Spaces.',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
    stack: ['Python', 'Flask', 'Gemini Pro', 'RAG', 'FAISS', 'Mermaid.js', 'Docker'],
    links: { live: '#', github: '#' },
  },
];

const skills = [
  {
    title: 'Languages',
    items: ['C++', 'Java', 'Python', 'PHP', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Flask', 'REST APIs', 'WebSockets', 'Microservices', 'Swagger/OpenAPI'],
  },
  {
    title: 'AI/ML',
    items: ['RAG', 'FAISS', 'sentence-transformers', 'Scikit-learn'],
  },
  {
    title: 'Frontend & Databases',
    items: ['React', 'Tailwind CSS', 'MongoDB', 'MySQL'],
  },
  {
    title: 'Cloud, DevOps & Tools',
    items: ['OCI', 'UNIX/Linux', 'Git', 'GitHub', 'GitLab', 'Docker', 'Prometheus', 'Grafana', 'Postman', 'VS Code'],
  },
  {
    title: 'Core Subjects',
    items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design'],
  },
];

const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  activeProfileIndex: 0,
  profiles: [
    {
      ...profile,
      headline: 'Project Intern @ Oracle CGBU',
      status: 'Building config automation, test generation, and AI tools',
      views: '0',
      avatarUrl: '',
      currentWork: 'Spring Boot microservices | JUnit automation | AI code-diagram tools',
      aboutBullets,
    },
    {
      ...profile,
      headline: 'Computer Engineering | Backend, AI & Systems',
      role: 'Computer Engineering Student',
      status: 'Solving DSA and shipping full-stack systems',
      views: '0',
      avatarUrl: '',
      currentWork: 'MERN apps | ML research | cloud and DevOps tooling',
      aboutBullets: [
        'I work across backend services, full-stack applications, AI tooling, and applied machine learning research.',
        'My project work includes real-time multiplayer systems, codebase analysis tools, diagram synchronization, and physiological signal classification.',
        'I have solved 500+ DSA problems across LeetCode and GeeksForGeeks while grounding projects in core CS fundamentals.',
      ],
    },
  ],
  experiences,
  education,
  projects,
  skills,
};

const HARDCODED_GITHUB_STATS: GitHubStats = {
  languages: [
    { name: 'Java', count: 8 },
    { name: 'Python', count: 7 },
    { name: 'JavaScript', count: 6 },
    { name: 'C++', count: 5 },
    { name: 'HTML/CSS', count: 4 },
    { name: 'PHP', count: 2 },
  ],
};

const fallbackHighlights = [
  {
    title: 'Academic Excellence Tuition Waiver',
    brief:
      'Awarded a tuition fee waiver for the second and third academic years for exceptional academic performance.',
    url: CERTIFICATES_URL,
    publishedAt: '2026-06-07',
    readTimeInMinutes: 1,
    coverImage:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: '500+ DSA Problems Solved',
    brief:
      'Solved 500+ DSA problems across LeetCode and GeeksForGeeks, with structured DSA training through CodeHelp.',
    url: LEETCODE_PROFILE_URL,
    publishedAt: '2026-06-07',
    readTimeInMinutes: 1,
    coverImage:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Oracle University Training',
    brief:
      'Completed OCI DevOps Professional, OCI Architect Associate Workshop, Java SE 21, Java EE 7, and UNIX/Linux Essentials training.',
    url: CERTIFICATES_URL,
    publishedAt: '2026-06-07',
    readTimeInMinutes: 1,
    coverImage:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
  },
];

const activityWeekdays = [
  { label: 'Mon', row: 2 },
  { label: 'Wed', row: 4 },
  { label: 'Fri', row: 6 },
];

const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
});

function getContributionLevel(weekIndex: number, dayIndex: number) {
  if (weekIndex > 50 && dayIndex > 4) return 0;
  if (weekIndex === 14 && dayIndex >= 3) return 4;
  if (weekIndex === 8 && dayIndex < 4) return 3;
  if (weekIndex < 2 && dayIndex > 2) return dayIndex === 5 ? 4 : 2;

  const seed = (weekIndex * 17 + dayIndex * 11 + 2026) % 19;
  if (seed < 5) return 1;
  if (seed < 10) return 2;
  if (seed < 13) return 3;
  if (seed === 18) return 4;
  return 0;
}

function addDays(date: Date, days: number) {
  const nextDate = new Date(date);
  nextDate.setUTCDate(nextDate.getUTCDate() + days);
  return nextDate;
}

function toIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function getContributionLabel(firstDate: string, lastDate: string) {
  const firstYear = new Date(`${firstDate}T00:00:00Z`).getUTCFullYear();
  const lastYear = new Date(`${lastDate}T00:00:00Z`).getUTCFullYear();
  return firstYear === lastYear ? String(lastYear) : 'the last year';
}

function normalizeContributionLevel(day: ContributionDay | ContributionApiDay) {
  const rawLevel =
    'level' in day && typeof day.level === 'number'
      ? day.level
      : 'intensity' in day && typeof day.intensity === 'number'
        ? day.intensity
        : undefined;

  if (typeof rawLevel === 'number') {
    return Math.max(0, Math.min(4, Math.round(rawLevel)));
  }

  if (day.count === 0) return 0;
  if (day.count < 3) return 1;
  if (day.count < 6) return 2;
  if (day.count < 10) return 3;
  return 4;
}

function createContributionCalendar(
  days: Array<ContributionDay | ContributionApiDay>,
  totalOverride?: number,
): ContributionCalendar {
  const sortedDays = [...days]
    .filter((day) => day.date)
    .sort((a, b) => a.date.localeCompare(b.date));

  const visibleDays = sortedDays.length ? sortedDays : fallbackContributionDays;
  const firstDate = new Date(`${visibleDays[0].date}T00:00:00Z`);
  const lastDate = new Date(`${visibleDays[visibleDays.length - 1].date}T00:00:00Z`);
  const gridStart = addDays(firstDate, -firstDate.getUTCDay());
  const gridEnd = addDays(lastDate, 6 - lastDate.getUTCDay());
  const dayMap = new Map(
    visibleDays.map((day) => [
      day.date,
      {
        date: day.date,
        count: day.count,
        level: normalizeContributionLevel(day),
      },
    ]),
  );
  const weeks: ContributionDay[][] = [];

  for (let cursor = new Date(gridStart); cursor <= gridEnd; cursor = addDays(cursor, 1)) {
    const weekIndex = Math.floor((cursor.getTime() - gridStart.getTime()) / (7 * 24 * 60 * 60 * 1000));
    const dayIndex = cursor.getUTCDay();
    const date = toIsoDate(cursor);

    if (!weeks[weekIndex]) {
      weeks[weekIndex] = Array.from({ length: 7 }, () => ({
        date: '',
        count: 0,
        level: 0,
        isPadding: true,
      }));
    }

    weeks[weekIndex][dayIndex] = dayMap.get(date) ?? {
      date,
      count: 0,
      level: 0,
      isPadding: true,
    };
  }

  const months: ActivityMonth[] = [];
  let previousMonth = '';

  weeks.forEach((week, index) => {
    const firstVisibleDay = week.find((day) => !day.isPadding) ?? week[0];
    const monthKey = firstVisibleDay.date.slice(0, 7);

    if (monthKey && monthKey !== previousMonth) {
      months.push({
        label: monthFormatter.format(new Date(`${firstVisibleDay.date}T00:00:00Z`)),
        column: index + 1,
      });
      previousMonth = monthKey;
    }
  });

  const today = toIsoDate(new Date());
  const todayCount = dayMap.get(today)?.count ?? 0;
  const total = totalOverride ?? visibleDays.reduce((sum, day) => sum + day.count, 0);

  return {
    weeks,
    months,
    total,
    todayCount,
    label: getContributionLabel(visibleDays[0].date, visibleDays[visibleDays.length - 1].date),
  };
}

const fallbackContributionStart = new Date(Date.UTC(new Date().getFullYear(), 0, 1));
const fallbackContributionDays: ContributionDay[] = Array.from({ length: 365 }, (_, index) => {
  const date = addDays(fallbackContributionStart, index);
  const weekIndex = Math.floor((index + fallbackContributionStart.getUTCDay()) / 7);
  const dayIndex = date.getUTCDay();
  const level = getContributionLevel(weekIndex, dayIndex);

  return {
    date: toIsoDate(date),
    count: level === 0 ? 0 : level + 1,
    level,
  };
});
const FALLBACK_CONTRIBUTION_CALENDAR = createContributionCalendar(fallbackContributionDays, 337);

const doodleActions = ['idle', 'wave', 'code', 'think', 'scan'] as const;

type Theme = 'dark' | 'light';
type DoodleAction = (typeof doodleActions)[number];

type HighlightItem = {
  title: string;
  brief: string;
  url: string;
  publishedAt?: string;
  readTimeInMinutes?: number;
  coverImage?: string;
};

type ActivityMonth = {
  label: string;
  column: number;
};

type ContributionDay = {
  date: string;
  count: number;
  level: number;
  isPadding?: boolean;
};

type ContributionCalendar = {
  weeks: ContributionDay[][];
  months: ActivityMonth[];
  total: number;
  todayCount: number;
  label: string;
};

type ContributionApiDay = {
  date: string;
  count: number;
  color?: string;
  intensity?: number;
  level?: number;
};

type ContributionApiResponse = {
  total?: number | Record<string, number>;
  contributions?: ContributionApiDay[];
};

type ProfileVariant = typeof profile & {
  headline: string;
  status: string;
  views: string;
  avatarUrl: string;
  currentWork: string;
  aboutBullets: string[];
};

type ExperienceItem = (typeof experiences)[number];
type EducationItem = (typeof education)[number];
type ProjectItem = (typeof projects)[number];
type SkillGroup = (typeof skills)[number];

type PortfolioData = {
  activeProfileIndex: number;
  profiles: ProfileVariant[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
};

type PortfolioExportFile = {
  schemaVersion?: number;
  exportedAt?: string;
  portfolio?: PortfolioData;
  data?: PortfolioData;
};

type GitHubStats = {
  languages: { name: string; count: number }[];
};

type Command = {
  id: string;
  label: string;
  description: string;
  group: 'Navigate' | 'Projects' | 'Highlights' | 'Actions';
  keywords: string;
  icon: ReactNode;
  run: () => void;
};

type ChatMessage = {
  role: 'assistant' | 'user';
  text: string;
};

type CounterApiResponse = {
  count?: number;
};

let visitorCountRequest: Promise<number | null> | null = null;

function formatCount(value: number) {
  return new Intl.NumberFormat('en-US').format(value);
}

function parseCount(value: string) {
  const parsed = Number.parseInt(value.replace(/[^\d]/g, ''), 10);
  return Number.isFinite(parsed) ? parsed : VISITOR_COUNT_BASE;
}

async function readCounter(endpoint: string) {
  const response = await fetch(endpoint);
  if (!response.ok) return null;

  const payload = (await response.json()) as CounterApiResponse;
  return typeof payload.count === 'number' ? payload.count : null;
}

async function incrementVisitorCounter() {
  let latestCount: number | null = null;

  for (let index = 0; index < VISITOR_COUNT_STEP; index += 1) {
    latestCount = await readCounter(`${VISITOR_COUNTER_ENDPOINT}/up`);
  }

  return latestCount;
}

function loadVisitorCount() {
  if (visitorCountRequest) {
    return visitorCountRequest;
  }

  visitorCountRequest = (async () => {
    const countedStatus = window.localStorage.getItem(VISITOR_COUNTED_STORAGE_KEY);

    if (countedStatus === 'true' || countedStatus === 'pending') {
      return readCounter(VISITOR_COUNTER_ENDPOINT);
    }

    window.localStorage.setItem(VISITOR_COUNTED_STORAGE_KEY, 'pending');

    try {
      const count = await incrementVisitorCounter();
      window.localStorage.setItem(VISITOR_COUNTED_STORAGE_KEY, 'true');
      return count;
    } catch {
      window.localStorage.removeItem(VISITOR_COUNTED_STORAGE_KEY);
      return readCounter(VISITOR_COUNTER_ENDPOINT);
    }
  })();

  return visitorCountRequest;
}

function useVisitorCount(fallbackViews: string) {
  const fallbackCount = parseCount(fallbackViews);
  const [views, setViews] = useState(() => formatCount(fallbackCount));

  useEffect(() => {
    let cancelled = false;

    loadVisitorCount()
      .then((counterValue) => {
        if (!cancelled && typeof counterValue === 'number') {
          setViews(formatCount(VISITOR_COUNT_BASE + counterValue));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setViews(formatCount(fallbackCount));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fallbackCount]);

  return views;
}

function getContributionTotal(payload: ContributionApiResponse, days: ContributionApiDay[]) {
  if (typeof payload.total === 'number') {
    return payload.total;
  }

  if (payload.total && typeof payload.total.lastYear === 'number') {
    return payload.total.lastYear;
  }

  return days.reduce((sum, day) => sum + day.count, 0);
}

function useGitHubContributions() {
  const [calendar, setCalendar] = useState<ContributionCalendar>(FALLBACK_CONTRIBUTION_CALENDAR);

  useEffect(() => {
    let cancelled = false;

    async function loadContributions() {
      try {
        const response = await fetch(GITHUB_CONTRIBUTIONS_ENDPOINT);

        if (!response.ok) {
          throw new Error('Contribution API request failed');
        }

        const payload = (await response.json()) as ContributionApiResponse;
        const contributionDays = payload.contributions?.filter((day) => day.date) ?? [];

        if (!cancelled && contributionDays.length > 0) {
          setCalendar(createContributionCalendar(contributionDays, getContributionTotal(payload, contributionDays)));
        }
      } catch {
        if (!cancelled) {
          setCalendar(FALLBACK_CONTRIBUTION_CALENDAR);
        }
      }
    }

    loadContributions();

    return () => {
      cancelled = true;
    };
  }, []);

  return calendar;
}

function normalizePortfolioData(value: PortfolioData): PortfolioData {
  const fallbackProfiles = DEFAULT_PORTFOLIO_DATA.profiles;
  const profiles = value.profiles?.length
    ? value.profiles.map((item, index) => ({
        ...(fallbackProfiles[index] ?? fallbackProfiles[0]),
        ...item,
        aboutBullets: item.aboutBullets?.length
          ? item.aboutBullets
          : (fallbackProfiles[index] ?? fallbackProfiles[0]).aboutBullets,
      }))
    : fallbackProfiles;
  const activeProfileIndex =
    Number.isInteger(value.activeProfileIndex) && value.activeProfileIndex >= 0
      ? Math.min(value.activeProfileIndex, profiles.length - 1)
      : 0;

  return {
    ...DEFAULT_PORTFOLIO_DATA,
    ...value,
    profiles,
    activeProfileIndex,
    experiences: value.experiences?.length ? value.experiences : DEFAULT_PORTFOLIO_DATA.experiences,
    education: value.education?.length ? value.education : DEFAULT_PORTFOLIO_DATA.education,
    projects: value.projects?.length ? value.projects : DEFAULT_PORTFOLIO_DATA.projects,
    skills: value.skills?.length ? value.skills : DEFAULT_PORTFOLIO_DATA.skills,
  };
}

function readPortfolioData(): PortfolioData {
  try {
    const stored = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!stored) return DEFAULT_PORTFOLIO_DATA;
    return normalizePortfolioData(JSON.parse(stored) as PortfolioData);
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

function persistPortfolioData(nextData: PortfolioData) {
  const normalized = normalizePortfolioData(nextData);
  window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

function getPortfolioExportPayload(data: PortfolioData) {
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    portfolio: normalizePortfolioData(data),
  };
}

function getPortfolioFromJson(value: unknown) {
  if (!value || typeof value !== 'object') {
    throw new Error('The file does not contain a portfolio object.');
  }

  const maybeExport = value as PortfolioExportFile;
  const payload = maybeExport.portfolio ?? maybeExport.data ?? (value as PortfolioData);

  if (!payload || typeof payload !== 'object' || !Array.isArray(payload.profiles)) {
    throw new Error('The JSON must include profiles, experiences, education, projects, and skills.');
  }

  return normalizePortfolioData(payload as PortfolioData);
}

function getExportFileName(data: PortfolioData) {
  const name = data.profiles[0]?.name || 'portfolio';
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'portfolio';

  return `${slug}-portfolio-content.json`;
}

function emitRouteChange() {
  window.dispatchEvent(new PopStateEvent('popstate'));
}

function navigateToRoute(path: string) {
  if (window.location.pathname !== path || window.location.hash) {
    window.history.pushState({}, '', path);
    emitRouteChange();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateToHref(href: string) {
  if (href === '/' || href === PROJECTS_ROUTE) {
    navigateToRoute(href);
    return;
  }

  if (href.startsWith('/#')) {
    const target = href.slice(1);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', href);
      emitRouteChange();
      window.requestAnimationFrame(() => scrollToSection(target));
      return;
    }
    scrollToSection(target);
    return;
  }

  if (href.startsWith('#')) {
    scrollToSection(href);
  }
}

function getNavigationIcon(href: string) {
  const target = href.startsWith('/#') ? href.slice(1) : href;

  if (href === '/') return <Home />;
  if (href === PROJECTS_ROUTE) return <Code2 />;
  if (target === '#achievements') return <GraduationCap />;
  if (target === '#experience') return <Briefcase />;
  if (target === '#education') return <GraduationCap />;
  if (target === '#skills') return <Terminal />;
  if (target === '#github') return <Github />;
  if (target === '#about') return <Heart />;
  return <Mail />;
}

function useGsapPortfolioAnimations(theme: Theme, activeProfileIndex: number, routePath: string) {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-line]',
        { autoAlpha: 0, y: 18, filter: 'blur(6px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
        },
      );

      gsap.fromTo(
        '[data-name-char]',
        { autoAlpha: 0, y: 14, filter: 'blur(5px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.58,
          stagger: 0.035,
          ease: 'power3.out',
          delay: 0.16,
        },
      );

      gsap.fromTo(
        '[data-status-char]',
        { autoAlpha: 0, y: 9 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.36,
          stagger: 0.014,
          ease: 'power2.out',
          delay: 0.74,
        },
      );

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-photo]').forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              scrub: true,
            },
          },
        );
      });

      const orbitTargets = gsap.utils.toArray<HTMLElement>('[data-orbit]');
      if (orbitTargets.length > 0) {
        gsap.to(orbitTargets, {
          rotate: 360,
          duration: 18,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }
    });

    return () => context.revert();
  }, [theme, activeProfileIndex, routePath]);
}

function playSoftClick() {
  const AudioContextClass =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) {
    return;
  }

  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = 'square';
  oscillator.frequency.setValueAtTime(420, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(720, context.currentTime + 0.08);
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.045, context.currentTime + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.13);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.14);
}

function scrollToSection(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SectionTitle({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-title" data-reveal>
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2>{title}</h2>
      {children ? <p className="section-description">{children}</p> : null}
    </div>
  );
}

function Header({
  profile,
  theme,
  routePath,
  onNavigate,
  onToggleTheme,
  onOpenSearch,
}: {
  profile: ProfileVariant;
  theme: Theme;
  routePath: string;
  onNavigate: (href: string) => void;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}) {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMoreOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!moreRef.current?.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMoreOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMoreOpen]);

  return (
    <header className="site-header">
      <a
        href="/"
        className="brand"
        aria-label="Go to home"
        onClick={(event) => {
          event.preventDefault();
          onNavigate('/');
        }}
      >
        <span>{profile.initials}</span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        {primaryNavItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={
              (item.href === '/' && routePath !== PROJECTS_ROUTE) ||
              (item.href === PROJECTS_ROUTE && routePath === PROJECTS_ROUTE)
                ? 'active'
                : undefined
            }
            onClick={(event) => {
              event.preventDefault();
              onNavigate(item.href);
            }}
          >
            {item.label}
          </a>
        ))}
        <div className="more-menu-wrap" ref={moreRef}>
          <button
            type="button"
            className="more-nav-button"
            aria-expanded={isMoreOpen}
            aria-haspopup="menu"
            onClick={() => setIsMoreOpen((current) => !current)}
          >
            More
            <ChevronDown aria-hidden="true" />
          </button>
          {isMoreOpen ? (
            <div className="more-menu" role="menu">
              {moreNavItems.map((item) => (
                <a
                  role="menuitem"
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    setIsMoreOpen(false);
                    onNavigate(item.href);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </nav>

      <div className="header-actions">
        <button type="button" className="search-pill" onClick={onOpenSearch} aria-label="Open search">
          <Search aria-hidden="true" />
          <span className="search-label">Search</span>
          <span className="shortcut" aria-hidden="true">
            <kbd>⌘</kbd>
            <kbd>K</kbd>
          </span>
        </button>
        <span className="header-separator" aria-hidden="true" />
        <button type="button" className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function HeroSection({
  profile,
  avatarIndex,
  avatarCount,
  onToggleProfile,
}: {
  profile: ProfileVariant;
  avatarIndex: number;
  avatarCount: number;
  onToggleProfile: () => void;
}) {
  return (
    <section id="top" className="hero-section">
      <div className="hero-pattern" data-hero-line aria-hidden="true" />
      <div className={`profile-row ${profile.avatarUrl ? 'has-avatar' : 'no-avatar'}`} data-hero-line>
        {profile.avatarUrl ? (
          <div className="profile-avatar" aria-hidden="true">
            <img src={profile.avatarUrl} alt="" />
          </div>
        ) : null}

        <div className="profile-copy">
          <button
            className="profile-switch"
            type="button"
            onClick={() => {
              playSoftClick();
              onToggleProfile();
            }}
            aria-label={
              avatarCount > 1
                ? `Switch profile picture, current picture ${avatarIndex + 1} of ${avatarCount}`
                : 'Open portfolio assistant'
            }
            title={avatarCount > 1 ? `Picture ${avatarIndex + 1} of ${avatarCount}` : 'Open assistant'}
          >
            <span className="profile-orb" aria-hidden="true" />
          </button>
          <h1 className="pixel-name" aria-label={profile.name}>
            {profile.name.split('').map((char, index) => (
              <span
                className={char === ' ' ? 'name-space' : undefined}
                data-name-char
                aria-hidden="true"
                key={`${char}-${index}`}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
          <p className="profile-role">{profile.headline}</p>
          <p className="status-line" aria-label={profile.status}>
            <span className="status-dot" aria-hidden="true" />
            <span className="status-copy" aria-hidden="true">
              {profile.status.split('').map((char, index) => (
                <span
                  className={char === ' ' ? 'status-space' : undefined}
                  data-status-char
                  key={`${char}-${index}`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
          </p>
        </div>

        <div className="profile-views" aria-label="Profile views">
          <Eye aria-hidden="true" />
          <span>{profile.views}</span>
        </div>
      </div>
    </section>
  );
}

function AboutSection({ profile }: { profile: ProfileVariant }) {
  return (
    <section id="about" className="site-section about-section">
      <SectionTitle title="About" />

      <ul className="about-list">
        {profile.aboutBullets.map((item) => (
          <li key={item} data-reveal>{item}</li>
        ))}
      </ul>

      <div className="connect-strip" data-reveal>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <Github aria-hidden="true" />
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin aria-hidden="true" />
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`}>
          <Mail aria-hidden="true" />
          Mail
        </a>
        <a href={profile.leetcode} target="_blank" rel="noreferrer">
          <Code2 aria-hidden="true" />
          LeetCode
        </a>
        <a href={profile.code360} target="_blank" rel="noreferrer">
          <Terminal aria-hidden="true" />
          Code360
        </a>
      </div>
    </section>
  );
}

function OracleLoopLogo() {
  return (
    <svg className="oracle-loop-logo" viewBox="0 0 32 21" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        fill="#C74634"
        d="M9.9,20.1c-5.5,0-9.9-4.4-9.9-9.9c0-5.5,4.4-9.9,9.9-9.9h11.6c5.5,0,9.9,4.4,9.9,9.9c0,5.5-4.4,9.9-9.9,9.9H9.9 M21.2,16.6c3.6,0,6.4-2.9,6.4-6.4c0-3.6-2.9-6.4-6.4-6.4h-11c-3.6,0-6.4,2.9-6.4,6.4s2.9,6.4,6.4,6.4H21.2"
      />
    </svg>
  );
}

function ExperienceSection({ experiences }: { experiences: ExperienceItem[] }) {
  return (
    <section id="experience" className="site-section">
      <SectionTitle kicker="Experience" title="Work timeline">
        Internship work across Oracle CGBU backend engineering and applied machine-learning research.
      </SectionTitle>

      <div className="timeline">
        {experiences.map((item) => {
          const isOracle = item.org.toLowerCase().includes('oracle');
          const isSamsung = item.org.toLowerCase().includes('samsung');

          return (
            <article className="timeline-card" key={`${item.org}-${item.role}`} data-reveal>
              <div className={`timeline-meta ${isSamsung ? 'samsung-meta' : isOracle ? 'oracle-meta' : 'generic-meta'}`}>
                {isSamsung ? (
                  <span className="company-wordmark samsung-wordmark">
                    <span>Samsung</span>
                    <span>Research</span>
                  </span>
                ) : isOracle ? (
                  <span className="company-wordmark oracle-wordmark">
                    <OracleLoopLogo />
                    <span>Oracle</span>
                  </span>
                ) : (
                  <span className="company-wordmark generic-wordmark">
                    <span>{item.logo}</span>
                    <small>Research</small>
                  </span>
                )}
              </div>
              <div>
                <h3>{item.role}</h3>
                <p className="muted">{item.org}</p>
                <p className="timeline-period">{item.period}</p>
                <p>{item.summary}</p>
                {item.details?.length ? (
                  <ul className="experience-list">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                ) : null}
                <div className="tag-row">
                  {item.stack.map((stack) => (
                    <span key={stack}>{stack}</span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function EducationSection({ education }: { education: EducationItem[] }) {
  return (
    <section id="education" className="site-section">
      <SectionTitle kicker="Education" title="Learning path">
        Formal CS learning plus self-directed AI engineering practice.
      </SectionTitle>

      <div className="education-list">
        {education.map((item) => (
          <article className="education-card" key={item.title} data-reveal>
            <div className="education-icon">
              <GraduationCap aria-hidden="true" />
            </div>
            <div>
              <h3>{item.title}</h3>
              <p className="muted">{item.institution}</p>
              <p>{item.summary}</p>
            </div>
            <span>{item.period}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function getToolkitIcon(label: string) {
  const normalized = label.toLowerCase();
  let Icon = Code2;

  if (normalized.includes('javascript')) Icon = FileJson2;
  else if (normalized.includes('typescript') || normalized.includes('react') || normalized.includes('redux')) Icon = Braces;
  else if (normalized === 'java') Icon = Coffee;
  else if (normalized.includes('python') || normalized.includes('c++') || normalized === 'c') Icon = FileCode2;
  else if (normalized.includes('mysql') || normalized.includes('mongo')) Icon = Database;
  else if (normalized.includes('git')) Icon = Github;
  else if (normalized.includes('langchain') || normalized.includes('mcp') || normalized.includes('n8n')) Icon = Bot;
  else if (
    normalized.includes('oci') ||
    normalized.includes('kubernetes') ||
    normalized.includes('helm') ||
    normalized.includes('docker') ||
    normalized.includes('prometheus') ||
    normalized.includes('ci/cd') ||
    normalized.includes('postman') ||
    normalized.includes('onnx')
  ) {
    Icon = Terminal;
  }

  return <Icon aria-hidden="true" />;
}

function getToolkitGroupIcon(title: string) {
  const normalized = title.toLowerCase();
  let Icon = Code2;

  if (normalized.includes('language')) Icon = FileCode2;
  else if (normalized.includes('framework')) Icon = Braces;
  else if (normalized.includes('database')) Icon = Database;
  else if (normalized.includes('cloud')) Icon = Terminal;
  else if (normalized.includes('tool')) Icon = Github;

  return <Icon aria-hidden="true" />;
}

function SkillsSection({ skills }: { skills: SkillGroup[] }) {
  return (
    <section id="skills" className="site-section">
      <SectionTitle kicker="Skills" title="Technical toolkit">
        Resume-backed stack across languages, full-stack development, cloud infrastructure, DevOps, and AI workflows.
      </SectionTitle>

      <div className="skills-grid">
        {skills.map((group) => (
          <article className="skill-card" key={group.title} data-reveal>
            <h3 className="skill-title">
              <span className="skill-title-icon">{getToolkitGroupIcon(group.title)}</span>
              <span>{group.title}</span>
            </h3>
            <div className="tag-row skill-tag-row">
              {group.items.map((item) => (
                <span className="skill-tag" key={item}>
                  <span className="skill-chip-icon">{getToolkitIcon(item)}</span>
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection({ projects, showTitle = true }: { projects: ProjectItem[]; showTitle?: boolean }) {
  return (
    <section id="projects" className="site-section">
      {showTitle ? (
        <SectionTitle kicker="Projects" title="Selected builds">
          Photo-backed case cards with a cleaner technical read than the previous giant project layout.
        </SectionTitle>
      ) : null}

      <div className="project-list">
        {projects.map((project) => (
          <article className="project-card" key={project.title} data-reveal>
            <div className="project-photo">
              <img src={project.image} alt="" data-photo loading="lazy" />
            </div>
            <div className="project-body">
              <div className="project-meta">
                <span>{project.year}</span>
                <Code2 aria-hidden="true" />
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-row">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="card-links">
                <a href={project.links.live}>Live <ArrowUpRight aria-hidden="true" /></a>
                <a href={project.links.github}>GitHub <Github aria-hidden="true" /></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectsPageHero({ projects }: { projects: ProjectItem[] }) {
  return (
    <section id="top" className="projects-page-hero">
      <div data-reveal>
        <p className="kicker">Projects</p>
        <h1>Selected builds</h1>
        <p>
          Focused case cards for shipped experiments, resume-backed systems, and AI/cloud engineering work.
        </p>
      </div>
      <div className="projects-page-actions" data-reveal>
        <span>{projects.length} featured projects</span>
        <a href="/" onClick={(event) => {
          event.preventDefault();
          navigateToHref('/');
        }}>
          Back home
        </a>
      </div>
    </section>
  );
}

function getLanguageIcon(language: string) {
  const normalized = language.toLowerCase();
  let Icon = Code2;

  if (normalized.includes('javascript')) Icon = FileJson2;
  else if (normalized.includes('typescript')) Icon = Braces;
  else if (normalized.includes('jupyter')) Icon = FileTerminal;
  else if (normalized.includes('python')) Icon = FileCode2;
  else if (normalized === 'java') Icon = Coffee;
  else if (normalized.includes('css')) Icon = Hash;
  else if (normalized.includes('sql')) Icon = Database;

  return <Icon aria-hidden="true" />;
}

function HighlightsSection({ highlights }: { highlights: HighlightItem[] }) {
  return (
    <section id="achievements" className="site-section">
      <SectionTitle kicker="Achievements" title="Highlights">
        Resume-backed achievements, coding practice, and Oracle University training.
      </SectionTitle>

      <div className="sync-row" data-reveal>
        <span className="sync-dot synced" />
        <span>Static cards linked to coding profiles and certificate records</span>
      </div>

      <div className="blog-list">
        {highlights.map((post) => (
          <a className="blog-card" key={post.title} href={post.url} target="_blank" rel="noreferrer" data-reveal>
            <div className="blog-cover">
              <img src={post.coverImage ?? fallbackHighlights[0].coverImage} alt="" data-photo loading="lazy" />
            </div>
            <div>
              <div className="project-meta">
                <span>{post.publishedAt ? new Date(post.publishedAt).getFullYear() : 'Draft'}</span>
                <span>Resume highlight</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.brief}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function GitHubSection({
  stats,
  activity,
}: {
  stats: GitHubStats | null;
  activity: ContributionCalendar;
}) {
  return (
    <section id="github" className="site-section">
      <div className="activity-card" data-reveal>
        <div className="activity-header">
          <h2>GitHub Activity</h2>
          <div className="activity-today">
            <span className="activity-cube" aria-hidden="true" />
            <span>
              {activity.todayCount > 0
                ? `${activity.todayCount} ${activity.todayCount === 1 ? 'activity' : 'activities'} today`
                : "Didn't code today"}
            </span>
          </div>
        </div>

        <div className="activity-scroll">
          <div className="activity-months" aria-hidden="true">
            {activity.months.map((month) => (
              <span style={{ gridColumn: `${month.column} / span 2` }} key={`${month.label}-${month.column}`}>
                {month.label}
              </span>
            ))}
          </div>

          <div className="activity-grid-wrap">
            <div className="activity-weekdays" aria-hidden="true">
              {activityWeekdays.map((day) => (
                <span style={{ gridRow: day.row }} key={day.label}>{day.label}</span>
              ))}
            </div>
            <div className="activity-grid" aria-label={`GitHub contribution activity for ${GITHUB_USERNAME}`}>
              {activity.weeks.map((week, weekIndex) => (
                <div className="activity-week" key={`week-${weekIndex}`}>
                  {week.map((day, dayIndex) => (
                    <span
                      className={`activity-cell level-${day.level}`}
                      key={`${day.date}-${dayIndex}`}
                      aria-label={`${day.date}: ${day.count} ${day.count === 1 ? 'contribution' : 'contributions'}`}
                      title={`${day.date}: ${day.count} ${day.count === 1 ? 'contribution' : 'contributions'}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="activity-footer">
            <span>{formatCount(activity.total)} activities in {activity.label}</span>
            <div className="activity-legend" aria-label="Contribution intensity legend">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <i className={`activity-cell level-${level}`} key={level} aria-hidden="true" />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      <aside className="github-side-panel" data-reveal>
        <div className="github-panel-head">
          <span>Top languages</span>
        </div>
        <div className="language-list">
          {stats?.languages.length
            ? stats.languages.map((language) => (
                <span className="language-pill" key={language.name}>
                  <span className="language-icon">{getLanguageIcon(language.name)}</span>
                  <span>{language.name}</span>
                  <small>{language.count}</small>
                </span>
              ))
            : ['TypeScript', 'JavaScript', 'Python'].map((language) => (
                <span className="language-pill muted-pill" key={language}>
                  <span className="language-icon">{getLanguageIcon(language)}</span>
                  <span>{language}</span>
                </span>
              ))}
        </div>
      </aside>
    </section>
  );
}

function ContactSection({ profile }: { profile: ProfileVariant }) {
  return (
    <section id="contact" className="site-section">
      <SectionTitle kicker="Contact" title="Let&apos;s talk">
        Reach out for AI products, full-stack prototypes, collaborations, or technical writing.
      </SectionTitle>

      <div className="contact-grid">
        {[
          { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <Mail /> },
          { label: 'GitHub', value: 'github.com/nakulupp1l', href: profile.github, icon: <Github /> },
          { label: 'LinkedIn', value: 'linkedin.com/in/nakuluppal963', href: profile.linkedin, icon: <Linkedin /> },
          { label: 'LeetCode', value: 'leetcode.com/u/NcT_sla96', href: profile.leetcode, icon: <Code2 /> },
          { label: 'Code360', value: 'naukri.com/code360/profile/N_Tsla', href: profile.code360, icon: <Terminal /> },
        ].map((item) => (
          <a className="contact-card" href={item.href} key={item.label} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" data-reveal>
            <span>{item.icon}</span>
            <div>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

function CommandPalette({
  profile,
  isOpen,
  onClose,
  commands,
  onAskAssistant,
}: {
  profile: ProfileVariant;
  isOpen: boolean;
  onClose: () => void;
  commands: Command[];
  onAskAssistant: (query: string) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timeout);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredCommands = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.description} ${command.keywords}`.toLowerCase().includes(normalized),
    );
  }, [commands, query]);

  if (!isOpen) return null;

  const groups = filteredCommands.reduce<Record<string, Command[]>>((acc, command) => {
    acc[command.group] = [...(acc[command.group] ?? []), command];
    return acc;
  }, {});

  return (
    <div className="palette-backdrop">
      <div className="command-palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette-input">
          <Search aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sections, projects, highlights, commands..."
          />
          <button type="button" onClick={onClose} aria-label="Close command palette">
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="palette-results">
          {Object.entries(groups).map(([group, groupCommands]) => (
            <div key={group}>
              <p className="palette-group">{group}</p>
              {groupCommands.map((command) => (
                <button
                  className="palette-item"
                  key={command.id}
                  type="button"
                  onClick={() => {
                    command.run();
                    onClose();
                  }}
                >
                  <span>{command.icon}</span>
                  <span>
                    <strong>{command.label}</strong>
                    <small>{command.description}</small>
                  </span>
                </button>
              ))}
            </div>
          ))}

          {query.trim() && filteredCommands.length === 0 ? (
            <button
              className="palette-item"
              type="button"
              onClick={() => {
                onAskAssistant(query);
                onClose();
              }}
            >
              <span><Bot aria-hidden="true" /></span>
              <span>
                <strong>Ask assistant about “{query}”</strong>
                <small>Open the personal chatbot prototype</small>
              </span>
            </button>
          ) : null}
        </div>

        <div className="palette-footer">
          <span>{profile.initials}</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}

function DoodleMascotSvg() {
  return (
    <svg viewBox="0 0 92 92" role="img" aria-hidden="true">
      <path className="doodle-shadow" d="M22 77c8 6 38 7 48 0" />
      <path className="doodle-arm left" d="M25 51c-8 0-12 5-13 12" />
      <path className="doodle-arm right" d="M67 51c8-1 13 3 15 10" />
      <path className="doodle-body" d="M24 35c0-13 9-22 22-22s22 9 22 22v21c0 13-9 21-22 21s-22-8-22-21V35Z" />
      <path className="doodle-screen" d="M31 35c0-8 6-14 15-14s15 6 15 14v15c0 9-6 15-15 15s-15-6-15-15V35Z" />
      <path className="doodle-eye left" d="M39 42h1" />
      <path className="doodle-eye right" d="M52 42h1" />
      <path className="doodle-mouth" d="M40 53c4 3 9 3 13 0" />
      <path className="doodle-antenna" d="M46 13V6" />
      <circle className="doodle-dot" cx="46" cy="5" r="3" />
      <path className="doodle-spark" d="M70 17l3-6 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" />
    </svg>
  );
}

function AssistantWidget({
  profile,
  isOpen,
  onOpenChange,
  seededPrompt,
  onSeedConsumed,
}: {
  profile: ProfileVariant;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  seededPrompt?: string;
  onSeedConsumed: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "I'm a prototype assistant. I can summarize Nakul's projects, stack, achievements, and contact paths.",
    },
  ]);
  const [input, setInput] = useState('');
  const [doodleAction, setDoodleAction] = useState<DoodleAction>('idle');

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDoodleAction(doodleActions[Math.floor(Math.random() * doodleActions.length)]);
    }, 4200);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setDoodleAction('wave');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!seededPrompt) return;
    onOpenChange(true);
    setInput(seededPrompt);
    onSeedConsumed();
  }, [onOpenChange, onSeedConsumed, seededPrompt]);

  const reply = (question: string) => {
    const normalized = question.toLowerCase();
    if (normalized.includes('achievement') || normalized.includes('training')) return "The highlights section covers Nakul's tuition fee waiver, 500+ DSA problems, and Oracle University training.";
    if (normalized.includes('project')) return "The project section highlights a real-time multiplayer chess platform and an AI code and diagram synchronizer from Nakul's resume.";
    if (normalized.includes('contact')) return `Email Nakul at ${profile.email}, or use the GitHub, LinkedIn, LeetCode, and Code360 links in the contact section.`;
    return 'This assistant is still a frontend prototype. The next step is connecting it to real portfolio data and voice AI.';
  };

  const sendMessage = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setMessages((current) => [...current, { role: 'user', text: trimmed }]);
    setInput('');
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: 'assistant', text: reply(trimmed) }]);
    }, 350);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {isOpen ? (
        <aside className="assistant-panel" aria-label="Portfolio assistant">
          <div className="assistant-head">
            <div className="assistant-head-main">
              <div className="assistant-mascot" data-action={doodleAction} aria-hidden="true">
                <DoodleMascotSvg />
              </div>
              <div>
                <strong>Nakul AI</strong>
                <span>Prototype | voice-ready</span>
              </div>
            </div>
            <button type="button" onClick={() => onOpenChange(false)} aria-label="Close assistant">
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="assistant-messages">
            {messages.map((message, index) => (
              <p className={message.role} key={`${message.role}-${index}`}>{message.text}</p>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="assistant-form">
            <button
              type="button"
              onClick={() => {
                playSoftClick();
                setInput('What should I know about Nakul?');
              }}
              aria-label="Prototype voice input"
            >
              <Terminal aria-hidden="true" />
            </button>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask something..." />
            <button type="submit" aria-label="Send message"><Send aria-hidden="true" /></button>
          </form>
        </aside>
      ) : null}

      {!isOpen ? (
        <button
          type="button"
          className="doodle-buddy"
          data-action={doodleAction}
          onClick={() => {
            playSoftClick();
            setDoodleAction('wave');
            onOpenChange(true);
          }}
          aria-label="Open assistant"
        >
          <span className="doodle-tooltip">
            {doodleAction === 'idle'
              ? 'idle'
              : doodleAction === 'wave'
                ? 'hello'
                : doodleAction === 'code'
                  ? 'coding'
                  : doodleAction === 'think'
                    ? 'thinking'
                    : 'scanning'}
          </span>
          <DoodleMascotSvg />
        </button>
      ) : null}
    </>
  );
}

function AdminDashboard({
  data,
  onSave,
  onReset,
}: {
  data: PortfolioData;
  onSave: (nextData: PortfolioData) => void;
  onReset: () => void;
}) {
  const [isAuthed, setIsAuthed] = useState(() => window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true');
  const [password, setPassword] = useState('');
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [selectedProfile, setSelectedProfile] = useState(data.activeProfileIndex);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [jsonDraft, setJsonDraft] = useState(() => ({
    experiences: JSON.stringify(data.experiences, null, 2),
    education: JSON.stringify(data.education, null, 2),
    projects: JSON.stringify(data.projects, null, 2),
    skills: JSON.stringify(data.skills, null, 2),
  }));
  const [error, setError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  useEffect(() => {
    setDraft(data);
    setSelectedProfile(data.activeProfileIndex);
    setJsonDraft({
      experiences: JSON.stringify(data.experiences, null, 2),
      education: JSON.stringify(data.education, null, 2),
      projects: JSON.stringify(data.projects, null, 2),
      skills: JSON.stringify(data.skills, null, 2),
    });
  }, [data]);

  const authenticate = (event: FormEvent) => {
    event.preventDefault();
    if (password === ADMIN_PASSWORD) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      setIsAuthed(true);
      setError('');
      return;
    }
    setError('Wrong password.');
  };

  const syncDraftState = (nextData: PortfolioData) => {
    setDraft(nextData);
    setSelectedProfile(nextData.activeProfileIndex);
    setJsonDraft({
      experiences: JSON.stringify(nextData.experiences, null, 2),
      education: JSON.stringify(nextData.education, null, 2),
      projects: JSON.stringify(nextData.projects, null, 2),
      skills: JSON.stringify(nextData.skills, null, 2),
    });
  };

  const updateProfile = (index: number, patch: Partial<ProfileVariant>) => {
    setDraft((current) => ({
      ...current,
      profiles: current.profiles.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item,
      ),
    }));
  };

  const getDraftData = () =>
    normalizePortfolioData({
      ...draft,
      experiences: JSON.parse(jsonDraft.experiences) as ExperienceItem[],
      education: JSON.parse(jsonDraft.education) as EducationItem[],
      projects: JSON.parse(jsonDraft.projects) as ProjectItem[],
      skills: JSON.parse(jsonDraft.skills) as SkillGroup[],
    });

  const saveChanges = () => {
    try {
      const nextData = getDraftData();
      onSave(nextData);
      syncDraftState(nextData);
      setSavedMessage('Saved locally. Public page updated.');
      setError('');
      window.setTimeout(() => setSavedMessage(''), 2400);
    } catch {
      setError('One of the JSON sections is invalid. Fix it before saving.');
      setSavedMessage('');
    }
  };

  const downloadJson = () => {
    try {
      const nextData = getDraftData();
      const blob = new Blob([JSON.stringify(getPortfolioExportPayload(nextData), null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = getExportFileName(nextData);
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      syncDraftState(nextData);
      setSavedMessage('JSON downloaded with the current edited content.');
      setError('');
      window.setTimeout(() => setSavedMessage(''), 2400);
    } catch {
      setError('Fix invalid JSON sections before downloading the full content file.');
      setSavedMessage('');
    }
  };

  const uploadJson = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    try {
      const text = await file.text();
      const nextData = getPortfolioFromJson(JSON.parse(text));
      onSave(nextData);
      syncDraftState(nextData);
      setSavedMessage('Uploaded JSON applied. The website content has been replaced.');
      setError('');
      window.setTimeout(() => setSavedMessage(''), 3200);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Could not import that JSON file.');
      setSavedMessage('');
    }
  };

  if (!isAuthed) {
    return (
      <main className="admin-shell">
        <section className="admin-login">
          <div className="admin-login-icon">
            <Lock aria-hidden="true" />
          </div>
          <p className="kicker">Control Room</p>
          <h1>Admin access</h1>
          <p>Enter the portfolio password to edit local content.</p>
          <form onSubmit={authenticate}>
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              placeholder="Password"
              autoFocus
            />
            <button type="submit">Unlock</button>
          </form>
          {error ? <p className="admin-error">{error}</p> : null}
          <a href="/">Back to site</a>
        </section>
      </main>
    );
  }

  const activeProfile = draft.profiles[selectedProfile] ?? draft.profiles[0];

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <p className="kicker">Control Room</p>
          <h1>Portfolio admin</h1>
          <p>Changes are saved in this browser until a backend CMS is added.</p>
        </div>
        <div className="admin-actions">
          <a href="/">View site</a>
          <button type="button" onClick={downloadJson}>
            <Download aria-hidden="true" />
            Download JSON
          </button>
          <button type="button" onClick={() => fileInputRef.current?.click()}>
            <Upload aria-hidden="true" />
            Upload JSON
          </button>
          <input
            ref={fileInputRef}
            className="admin-file-input"
            type="file"
            accept="application/json,.json"
            onChange={uploadJson}
          />
          <button type="button" onClick={saveChanges}>
            <Save aria-hidden="true" />
            Save
          </button>
          <button
            type="button"
            onClick={() => {
              onReset();
              setSavedMessage('Reset to defaults.');
              window.setTimeout(() => setSavedMessage(''), 2400);
            }}
          >
            <RotateCcw aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => {
              window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
              setIsAuthed(false);
            }}
          >
            <LogOut aria-hidden="true" />
            Logout
          </button>
        </div>
      </header>

      {error ? <p className="admin-error">{error}</p> : null}
      {savedMessage ? <p className="admin-success">{savedMessage}</p> : null}

      <section className="admin-panel admin-transfer-panel">
        <div>
          <h2>Portable content JSON</h2>
          <p>
            Download the full editable content model, edit it elsewhere, then upload it here to replace
            profiles, experience, education, projects, and skills in one go.
          </p>
        </div>
        <pre>{`{
  "schemaVersion": 1,
  "portfolio": {
    "profiles": [...],
    "experiences": [...],
    "education": [...],
    "projects": [...],
    "skills": [...]
  }
}`}</pre>
      </section>

      <section className="admin-panel">
        <div className="admin-panel-head">
          <div>
            <h2>Profile switch</h2>
            <p>The small button above the name cycles profile pictures when more than one avatar is available.</p>
          </div>
          <div className="admin-tabs">
            {draft.profiles.map((item, index) => (
              <button
                type="button"
                className={selectedProfile === index ? 'active' : undefined}
                key={`${item.name}-${index}`}
                onClick={() => {
                  setSelectedProfile(index);
                  setDraft((current) => ({ ...current, activeProfileIndex: index }));
                }}
              >
                Profile {index + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="admin-grid">
          <label>
            Name
            <input value={activeProfile.name} onChange={(event) => updateProfile(selectedProfile, { name: event.target.value })} />
          </label>
          <label>
            Initials
            <input value={activeProfile.initials} onChange={(event) => updateProfile(selectedProfile, { initials: event.target.value })} />
          </label>
          <label>
            Headline
            <input value={activeProfile.headline} onChange={(event) => updateProfile(selectedProfile, { headline: event.target.value })} />
          </label>
          <label>
            Role
            <input value={activeProfile.role} onChange={(event) => updateProfile(selectedProfile, { role: event.target.value })} />
          </label>
          <label>
            Status
            <input value={activeProfile.status} onChange={(event) => updateProfile(selectedProfile, { status: event.target.value })} />
          </label>
          <label>
            Views fallback
            <input value={activeProfile.views} onChange={(event) => updateProfile(selectedProfile, { views: event.target.value })} />
          </label>
          <label>
            Avatar URL
            <input value={activeProfile.avatarUrl} onChange={(event) => updateProfile(selectedProfile, { avatarUrl: event.target.value })} placeholder="/profile-avatar.jpg or blank" />
          </label>
          <label>
            Email
            <input value={activeProfile.email} onChange={(event) => updateProfile(selectedProfile, { email: event.target.value })} />
          </label>
          <label>
            GitHub URL
            <input value={activeProfile.github} onChange={(event) => updateProfile(selectedProfile, { github: event.target.value })} />
          </label>
          <label>
            LinkedIn URL
            <input value={activeProfile.linkedin} onChange={(event) => updateProfile(selectedProfile, { linkedin: event.target.value })} />
          </label>
          <label>
            LeetCode URL
            <input value={activeProfile.leetcode} onChange={(event) => updateProfile(selectedProfile, { leetcode: event.target.value })} />
          </label>
          <label>
            Code360 URL
            <input value={activeProfile.code360} onChange={(event) => updateProfile(selectedProfile, { code360: event.target.value })} />
          </label>
          <label>
            Certificates URL
            <input value={activeProfile.certificates} onChange={(event) => updateProfile(selectedProfile, { certificates: event.target.value })} />
          </label>
          <label className="admin-wide">
            About bullets, one per line
            <textarea
              value={activeProfile.aboutBullets.join('\n')}
              onChange={(event) =>
                updateProfile(selectedProfile, {
                  aboutBullets: event.target.value.split('\n').map((item) => item.trim()).filter(Boolean),
                })
              }
              rows={6}
            />
          </label>
        </div>
      </section>

      <section className="admin-panel">
        <div className="admin-panel-head">
          <div>
            <h2>Section data</h2>
            <p>Edit full lists as JSON while the content model is still changing.</p>
          </div>
        </div>
        <div className="admin-json-grid">
          <label>
            Experience JSON
            <textarea value={jsonDraft.experiences} onChange={(event) => setJsonDraft((current) => ({ ...current, experiences: event.target.value }))} rows={14} />
          </label>
          <label>
            Education JSON
            <textarea value={jsonDraft.education} onChange={(event) => setJsonDraft((current) => ({ ...current, education: event.target.value }))} rows={14} />
          </label>
          <label>
            Projects JSON
            <textarea value={jsonDraft.projects} onChange={(event) => setJsonDraft((current) => ({ ...current, projects: event.target.value }))} rows={14} />
          </label>
          <label>
            Skills JSON
            <textarea value={jsonDraft.skills} onChange={(event) => setJsonDraft((current) => ({ ...current, skills: event.target.value }))} rows={14} />
          </label>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' ? 'light' : 'dark';
  });
  const [routePath, setRoutePath] = useState(() => window.location.pathname);
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() => readPortfolioData());
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [seededPrompt, setSeededPrompt] = useState<string>();
  const [activeAvatarIndex, setActiveAvatarIndex] = useState(0);
  const highlights = fallbackHighlights;
  const githubStats = HARDCODED_GITHUB_STATS;
  const githubActivity = useGitHubContributions();
  const currentProfile = portfolioData.profiles[0] ?? DEFAULT_PORTFOLIO_DATA.profiles[0];
  const visitorViews = useVisitorCount(currentProfile.views);
  const avatarUrls = useMemo(() => {
    const seen = new Set<string>();
    return portfolioData.profiles
      .map((item) => item.avatarUrl?.trim())
      .filter((url): url is string => Boolean(url))
      .filter((url) => {
        if (seen.has(url)) return false;
        seen.add(url);
        return true;
      });
  }, [portfolioData.profiles]);
  const heroProfile = useMemo(
    () => ({
      ...currentProfile,
      avatarUrl: avatarUrls[activeAvatarIndex] ?? currentProfile.avatarUrl,
      views: visitorViews,
    }),
    [activeAvatarIndex, avatarUrls, currentProfile, visitorViews],
  );

  useGsapPortfolioAnimations(theme, activeAvatarIndex, routePath);

  useEffect(() => {
    const handlePopState = () => setRoutePath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.title =
      routePath === ADMIN_ROUTE
        ? `${currentProfile.name} -- Control Room`
        : routePath === PROJECTS_ROUTE
        ? `${currentProfile.name} -- Projects`
        : `${currentProfile.name} -- Portfolio`;
  }, [currentProfile.name, routePath]);

  useEffect(() => {
    if (activeAvatarIndex >= avatarUrls.length) {
      setActiveAvatarIndex(0);
    }
  }, [activeAvatarIndex, avatarUrls.length]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsPaletteOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openAssistant = (query?: string) => {
    setIsAssistantOpen(true);
    if (query) setSeededPrompt(query);
  };

  const savePortfolioData = (nextData: PortfolioData) => {
    setPortfolioData(persistPortfolioData(nextData));
  };

  const resetPortfolioData = () => {
    window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
    setPortfolioData(DEFAULT_PORTFOLIO_DATA);
  };

  const toggleProfile = () => {
    if (avatarUrls.length > 1) {
      setActiveAvatarIndex((current) => (current + 1) % avatarUrls.length);
      return;
    }
    openAssistant('Tell me about this portfolio.');
  };

  const commands = useMemo<Command[]>(
    () => [
      ...navItems.map((item) => ({
        id: item.href,
        label: item.label,
        description: `Jump to ${item.label.toLowerCase()}`,
        group: 'Navigate' as const,
        keywords: item.label,
        icon: getNavigationIcon(item.href),
        run: () => navigateToHref(item.href),
      })),
      ...portfolioData.projects.map((project) => ({
        id: project.title,
        label: project.title,
        description: project.description,
        group: 'Projects' as const,
        keywords: project.stack.join(' '),
        icon: <Code2 />,
        run: () => navigateToHref(PROJECTS_ROUTE),
      })),
      ...highlights.map((post) => ({
        id: post.title,
        label: post.title,
        description: post.brief,
        group: 'Highlights' as const,
        keywords: 'achievement training certificate coding profile dsa',
        icon: <Newspaper />,
        run: () => window.open(post.url, '_blank'),
      })),
      {
        id: 'theme',
        label: 'Toggle theme',
        description: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
        group: 'Actions',
        keywords: 'theme light dark',
        icon: theme === 'dark' ? <Sun /> : <Moon />,
        run: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
      },
      {
        id: 'copy-email',
        label: 'Copy email',
        description: currentProfile.email,
        group: 'Actions',
        keywords: 'contact email',
        icon: <Copy />,
        run: () => navigator.clipboard?.writeText(currentProfile.email),
      },
      {
        id: 'assistant',
        label: 'Open assistant',
        description: 'Open the personal chatbot prototype',
        group: 'Actions',
        keywords: 'chatbot voice ai assistant',
        icon: <Bot />,
        run: () => openAssistant(),
      },
    ],
    [currentProfile.email, portfolioData.projects, highlights, theme],
  );

  if (routePath === ADMIN_ROUTE) {
    return (
      <AdminDashboard
        data={portfolioData}
        onSave={savePortfolioData}
        onReset={resetPortfolioData}
      />
    );
  }

  const footer = (
    <footer className="site-footer">
      <span>Copyright 2026 {currentProfile.name}</span>
      <span>Built with LLMs, coffee, and careful UI.</span>
    </footer>
  );

  const overlays = (
    <>
      <CommandPalette
        profile={currentProfile}
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        commands={commands}
        onAskAssistant={openAssistant}
      />
      <AssistantWidget
        profile={currentProfile}
        isOpen={isAssistantOpen}
        onOpenChange={setIsAssistantOpen}
        seededPrompt={seededPrompt}
        onSeedConsumed={() => setSeededPrompt(undefined)}
      />
    </>
  );

  if (routePath === PROJECTS_ROUTE) {
    return (
      <main className="app-shell">
        <div className="site-frame">
          <Header
            profile={currentProfile}
            theme={theme}
            routePath={routePath}
            onNavigate={navigateToHref}
            onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
            onOpenSearch={() => setIsPaletteOpen(true)}
          />
          <ProjectsPageHero projects={portfolioData.projects} />
          <ProjectsSection projects={portfolioData.projects} showTitle={false} />
          {footer}
        </div>

        {overlays}
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="site-frame">
        <Header
          profile={currentProfile}
          theme={theme}
          routePath={routePath}
          onNavigate={navigateToHref}
          onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          onOpenSearch={() => setIsPaletteOpen(true)}
        />
        <HeroSection
          profile={heroProfile}
          avatarIndex={activeAvatarIndex}
          avatarCount={avatarUrls.length}
          onToggleProfile={toggleProfile}
        />
        <AboutSection profile={currentProfile} />
        <ExperienceSection experiences={portfolioData.experiences} />
        <EducationSection education={portfolioData.education} />
        <SkillsSection skills={portfolioData.skills} />
        <GitHubSection stats={githubStats} activity={githubActivity} />
        <HighlightsSection highlights={highlights} />
        <ContactSection profile={currentProfile} />
        {footer}
      </div>

      {overlays}
    </main>
  );
}
