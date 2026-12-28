// Central settings for lufsec.com — edit links, forms and copy here.

export const SITE = {
  title: 'LufSec',
  tagline: 'A CISO who knows how to hack.',
  description:
    'LufSec: hacking demos, breach breakdowns, the Inside Cyber Minds podcast, hands-on cybersecurity courses and security consulting from Luciano Ferrari.',
  url: 'https://www.lufsec.com',
  logo: '/lufsec-logo.png',
  favicon: '/favicon.png',
  ogImage: '/img/hero.jpg',
  gaId: 'G-LP6ZQYG2VZ',
};

export const YOUTUBE = {
  channelId: 'UCzHXTdESUrgGXit_pLVOcrA',
  url: 'https://www.youtube.com/@lufsec',
  subscribe: 'https://www.youtube.com/@lufsec?sub_confirmation=1',
  subscribers: '45K+',
};

export const BLOG_URL = 'https://blog.lufsec.com';

// Thinkific stays online for existing students while the plan is active.
export const THINKIFIC = 'https://lufsec.thinkific.com';
export const STUDENT_LOGIN = `${THINKIFIC}/users/sign_in`;

export const NAV = [
  { label: 'Videos', href: '/#videos' },
  { label: 'Podcast', href: '/podcast/' },
  { label: 'Courses', href: '/courses/' },
  { label: 'Consulting', href: '/consulting/' },
  { label: 'Blog', href: BLOG_URL },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const SOCIAL = {
  youtube: 'https://www.youtube.com/@lufsec',
  instagram: 'https://instagram.com/lufsec',
  linkedin: 'https://www.linkedin.com/company/lufsec',
};

export const PODCAST = {
  name: 'Inside Cyber Minds',
  platforms: [
    { label: 'YouTube', href: 'https://youtube.com/@Lufsec' },
    { label: 'Spotify', href: 'https://open.spotify.com/show/6hWg94SxRjHUMCMXoKutlc' },
    { label: 'Apple Podcasts', href: 'https://podcasts.apple.com/us/podcast/inside-cyber-minds/id1851011640' },
    { label: 'Amazon Music', href: 'https://music.amazon.com/podcasts/87069409-9772-4c83-821a-d5607e52be51/inside-cyber-minds' },
    { label: 'Audible', href: 'https://www.audible.com/podcast/Inside-Cyber-Minds/B0G15CT6R1' },
  ],
};

// Kit forms. Submissions go straight to Kit.
export const KIT = {
  newsletterFormId: '3857278', // "Light Theme Form" in Kit
  contactFormId: '3857279', // "Dark Theme Form" in Kit (fields: first_name, company, contact_message)
};

export const CONTACT = {
  email: 'info@lufsec.com',
  location: 'Winter Garden, Florida',
};

/*
  COURSES
  Courses are moving to Udemy. Add each course's Udemy link to `udemy`. Until a
  link is set, the button points to the course on Thinkific.
*/
export const COURSES = [
  {
    title: 'Introduction to Prompt Hacking for LLMs',
    topic: 'AI Security',
    level: 'Beginner',
    blurb:
      'Hands-on prompt injection and jailbreaking for people new to AI security. No coding or machine learning background needed.',
    udemy: 'https://www.udemy.com/course/prompt-injection-llm-hacking/',
    thinkific: `${THINKIFIC}/products/courses/prompt-hacking-for-llms-intro`,
  },
  {
    title: 'Car Hacking 101: From Key Fob Cracking to Full System Exploitation',
    topic: 'Car Hacking',
    level: 'Intermediate',
    blurb:
      'Automotive security from the ground up: vehicle networks, CAN bus, key fobs and exploiting real vehicle systems.',
    udemy: '',
    thinkific: `${THINKIFIC}/products/courses/car-hacking`,
  },
  {
    title: 'IoT Hacking, Pentesting, and Exploitation',
    topic: 'IoT Hacking',
    level: 'Intermediate',
    blurb:
      'Attack IoT devices through their hardware and software interfaces, with hands-on labs from recon to exploitation.',
    udemy: 'https://www.udemy.com/course/iot-pentest/',
    thinkific: `${THINKIFIC}/products/courses/iot-hacking`,
  },
];

export const MENTORSHIP = {
  title: 'Hacking AI Agents: Live Mentorship',
  blurb:
    'Eight weeks live with Luciano, testing real AI agents for vulnerabilities: prompt injection, tool abuse, data leaks and the defenses that stop them.',
  href: 'https://mentorship.lufsec.com',
};

export const FREE = [
  {
    title: 'LLM Prompt Injection Cheat Sheet',
    blurb: 'The prompt-injection and AI-agent attacks every defender should know, on one page.',
    href: `${THINKIFIC}/products/digital_downloads/llm-security-cheat-sheet`,
    cta: 'Get the cheat sheet',
  },
  {
    title: 'Starting Your Cyber Security Career Guide',
    blurb: 'The roles, skills, certifications and the shortest route into the industry.',
    href: `${THINKIFIC}/products/digital_downloads/cyber-security-career-guide`,
    cta: 'Get the guide',
  },
  {
    title: 'Introduction to IoT Hacking',
    blurb: 'A free starter course on how connected devices get attacked.',
    href: `${THINKIFIC}/products/courses/intro-iot-hacking`,
    cta: 'Start free',
  },
  {
    title: 'Security Awareness Training for Corporate Users',
    blurb: 'Practical security awareness for teams, from phishing to passwords.',
    href: `${THINKIFIC}/products/courses/security-awareness-training`,
    cta: 'Start free',
  },
  {
    title: 'Break the Bot',
    blurb: 'Practice prompt injection against live AI targets. Free.',
    href: 'https://breakbot.lufsec.com',
    cta: 'Play now',
  },
];

export const SERVICES = [
  {
    title: 'Fractional CISO',
    blurb:
      'Security leadership without a full-time hire: strategy, roadmap, board reporting and building the program your stage needs.',
  },
  {
    title: 'Compliance programs',
    blurb:
      'SOC 2, ISO 27001 and PCI DSS readiness and audit support from someone who has led those audits, including a zero-finding SOC 2.',
  },
  {
    title: 'Penetration testing & PCI segmentation testing',
    blurb:
      'Network, web and PCI segmentation testing by a CISO who still hacks, with findings written for engineers and executives.',
  },
  {
    title: 'AI security assessments',
    blurb:
      'Red teaming for LLM apps and AI agents: prompt injection, tool abuse, data leakage and guardrail testing.',
  },
  {
    title: 'Tabletop exercises',
    blurb:
      'Realistic incident scenarios for IT and leadership teams, from ransomware to AI-driven breaches, with a clear after-action report.',
  },
  {
    title: 'Privacy assessments',
    blurb: 'Website and program privacy reviews against GDPR, CCPA, LGPD and similar laws.',
  },
];

/*
  HOLIDAY SALE
  Turns on the seasonal theme and adds the Udemy coupon to every Udemy course
  link. Create the same coupon code on each Udemy course first, and check that
  it lasts until `until` there too (Udemy custom-price coupons run 31 days).
  Set `on: false` (or let `until` pass) to switch it all off.
  `theme` picks the look: 'newyear' (gold, confetti, fireworks) or 'xmas' (snow).
*/
const THEMES = {
  xmas: { name: 'Christmas sale', icon: '🎄', noteIcon: '🎁' },
  newyear: { name: 'New Year sale', icon: '🎆', noteIcon: '🥂' },
};

export const HOLIDAY = {
  on: true,
  theme: 'newyear' as keyof typeof THEMES,
  until: '2027-01-18', // last day shown, Eastern time
  code: 'XMAS50',
  percent: 50,
};

export const HOLIDAY_THEME = THEMES[HOLIDAY.theme];

export const holidayActive = (now = new Date()) =>
  HOLIDAY.on && now <= new Date(`${HOLIDAY.until}T23:59:59-05:00`);

// Udemy link with the holiday coupon applied while the sale is on.
export const udemyLink = (url: string) =>
  url && holidayActive() ? `${url}${url.includes('?') ? '&' : '?'}couponCode=${HOLIDAY.code}` : url;
