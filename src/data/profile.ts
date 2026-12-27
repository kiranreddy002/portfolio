/**
 * ─────────────────────────────────────────────────────────────
 *  ALL YOUR DETAILS LIVE IN THIS ONE FILE.
 *  Edit the text below and the website updates.
 *
 *  Anything still written like '[THIS]' (in square brackets) is
 *  hidden on the site until you replace it with the real value.
 * ─────────────────────────────────────────────────────────────
 */

/** true once a value has been filled in (not empty and not a '[PLACEHOLDER]'). */
export const isSet = (v?: string | null): v is string => !!v && !v.trim().startsWith('[');

export const profile = {
  name: 'Kiran Reddy',
  initials: 'KR',
  /** Your personal title, shown under "Hi, I'm …" in the hero. */
  title: 'Software Engineer & UI/UX Designer',
  /** Where you work now: shown in the green badge at the top of the hero. Leave '' to hide it. */
  currently: 'Software Engineer at BigHammer.ai',
  headline: 'I design and build web applications – from the interface to the API.',
  intro:
    'At BigHammer.ai I design user interfaces and user flows and build them into working web features. ' +
    'I work across the stack – React, Next.js and TypeScript on the frontend, Python and FastAPI on the backend.',
  location: 'Hyderabad, India',
  /** Your photo: put the file in the public/ folder, e.g. public/me.jpg, then write '/me.jpg' here. */
  photo: '/me.jpg',
  /** Your CV as a PDF in public/, e.g. '/Kiran-Reddy-Resume.pdf'. Shows a "Download CV" button. */
  resume: '[RESUME PDF]',
};

export const contact = {
  email: 'kiranreddystudio@gmail.com',
  /** With country code, digits only, e.g. '919876543210'. Used for Call and WhatsApp. */
  phone: '917032810757',
  /** How the number is shown on the page, e.g. '+91 98765 43210'. */
  phoneDisplay: '+91 70328 10757',
};

/** The message already typed in when a visitor opens WhatsApp or email from the site. */
export const enquiryMessage = "Hi Kiran, I came across your portfolio and would like to connect.";

/** WhatsApp chat with the enquiry message filled in (null until a phone number is set). */
export const whatsappStart = isSet(contact.phone) ? `https://wa.me/${contact.phone}?text=${encodeURIComponent(enquiryMessage)}` : null;

/** Profiles shown in the Contact section. Leave '[...]' to hide one. */
export const links = {
  github: 'https://github.com/kiranreddy002',
  linkedin: 'https://www.linkedin.com/in/kiranreddy02/',
  leetcode: '[LEETCODE URL]',
  hackerrank: '[HACKERRANK URL]',
  instagram: 'https://www.instagram.com/kiran_reddy_19/',
};

export const skillGroups = [
  { title: 'Frontend & design', items: ['UI/UX design', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML & CSS', 'Framer Motion', 'Canvas animation'] },
  { title: 'Backend', items: ['Python', 'FastAPI', 'REST APIs', 'SQL databases', 'Authentication', 'Admin dashboards'] },
  { title: 'Tools & delivery', items: ['Git & GitHub', 'Playwright testing', 'Vercel', 'Render', 'Responsive design', 'Google Analytics'] },
];

export interface Project {
  title: string;
  kind: string;
  description: string;
  highlights: string[];
  tech: string[];
  /** Screenshot in public/projects/. Leave '' for a text-only card. */
  image: string;
  live: string;
  code: string;
  featured?: boolean;
}

/**
 * Your BigHammer.ai work (add entries here). The Projects section and its menu link stay hidden
 * while this list is empty.
 */
export const projects: Project[] = [];

/** Work history and education, newest first. Entries whose title is still '[...]' are hidden. */
export const experience = [
  {
    title: 'Software Engineer & UI/UX Designer',
    place: 'BigHammer.ai',
    period: 'Mar 2026 – Present',
    points: ['Design user interfaces and user flows, and build them into working web features.'],
  },
  {
    title: 'Full Stack Python Intern',
    place: 'BigHammer.ai',
    period: 'Jun 2025 – Mar 2026',
    points: ['Built web applications with Python on the backend and modern tools on the frontend.'],
  },
  {
    title: 'Master of Computer Applications (MCA)',
    place: 'Man Power Development College',
    period: '2025',
    points: [],
  },
];
