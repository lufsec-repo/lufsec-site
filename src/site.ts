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

// Thinkific takes no new signups on free accounts from December 31, 2026.
// While this is false, items with no new home yet link to their training page,
// which shows a waitlist form. Set it to true to link to Thinkific again.
export const THINKIFIC_OPEN: boolean = false;
const onThinkific = (path: string, slug: string) =>
  THINKIFIC_OPEN ? `${THINKIFIC}${path}` : `/training/${slug}/`;
const openCta = (cta: string, moved = false) => (THINKIFIC_OPEN || moved ? cta : 'Join the waitlist');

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

// The PDF behind the cheat sheet signup. Lives in public/downloads/.
export const CHEAT_SHEET_PDF = '/downloads/llm-prompt-injection-cheat-sheet.pdf';

// Free training hosted here instead of Thinkific. Until a value is set, that
// item uses Thinkific, or its waitlist if THINKIFIC_OPEN is false.
export const CAREER_GUIDE_PDF = '/downloads/cyber-security-career-guide.pdf';
export const AWARENESS_VIDEO = ''; // YouTube video ID (unlisted is fine)
// YouTube video IDs, played in order on the Introduction to IoT Hacking page.
export const INTRO_IOT_VIDEOS: string[] = [
  'Be5MdzT3AfA', // Is your IoT device secure?
  'DJUHX8IVTqA', // Choosing an operating system
  'mv0aNwteAtQ', // Building a lab on a budget
  'FYWWhWUWpzY', // Software you need
  '2sNFeGkjqlE', // Pentesting hardware
  'Yuc5Y_l0ytU', // Dumping firmware
];

export const CONTACT = {
  email: 'info@lufsec.com',
  location: 'Winter Garden, Florida',
};

/*
  COURSES
  Courses are moving to Udemy. Add each course's Udemy link to `udemy`. Until a
  link is set, the button uses `thinkific` (see THINKIFIC_OPEN).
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
    thinkific: onThinkific('/products/courses/car-hacking', 'car-hacking'),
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
    blurb: 'The prompt-injection and AI-agent attacks every defender should know, and how to stop them.',
    href: '/training/llm-security-cheat-sheet/', // signup form, then /download/
    cta: 'Get the cheat sheet',
  },
  {
    title: 'Starting Your Cyber Security Career Guide',
    blurb: 'The roles, skills, certifications and the shortest route into the industry.',
    href: CAREER_GUIDE_PDF
      ? '/training/cyber-security-career-guide/' // signup form, then /download/
      : onThinkific('/products/digital_downloads/cyber-security-career-guide', 'cyber-security-career-guide'),
    cta: openCta('Get the guide', !!CAREER_GUIDE_PDF),
  },
  {
    title: 'Introduction to IoT Hacking',
    blurb: 'Free video lessons on building an IoT hacking lab and dumping your first firmware.',
    href: INTRO_IOT_VIDEOS.length
      ? '/training/intro-iot-hacking/'
      : onThinkific('/products/courses/intro-iot-hacking', 'intro-iot-hacking'),
    cta: openCta('Start free', !!INTRO_IOT_VIDEOS.length),
  },
  {
    title: 'Security Awareness Training for Corporate Users',
    blurb: 'Practical security awareness for teams, from phishing to passwords.',
    href: AWARENESS_VIDEO
      ? '/training/security-awareness-training/'
      : onThinkific('/products/courses/security-awareness-training', 'security-awareness-training'),
    cta: openCta('Start free', !!AWARENESS_VIDEO),
  },
  {
    title: 'Break the Bot',
    blurb: 'Practice prompt injection against live AI targets. Free.',
    href: 'https://breakbot.lufsec.com',
    cta: 'Play now',
  },
];

/*
  SERVICES
  Grouped as shown on /consulting/. Services with `featured: true` are also
  listed on the home page.
*/
interface Service {
  title: string;
  blurb: string;
  featured?: boolean;
}

export const SERVICE_GROUPS: { id: string; title: string; intro: string; services: Service[] }[] = [
  {
    id: 'compliance',
    title: 'Leadership, compliance & privacy',
    intro: 'Build the program, pass the audit and meet privacy law.',
    services: [
      {
        title: 'Fractional CISO',
        featured: true,
        blurb:
          'Security leadership without a full-time hire: strategy, roadmap, board reporting and building the program your stage needs.',
      },
      {
        title: 'Compliance programs',
        featured: true,
        blurb:
          'SOC 2, ISO 27001 and PCI DSS readiness and audit support from someone who has led those audits, including a zero-finding SOC 2.',
      },
      {
        title: 'Privacy: LGPD, GDPR & CCPA',
        featured: true,
        blurb:
          "Website and program privacy reviews against Brazil's LGPD, Europe's GDPR, California's CCPA and similar laws, with a clear list of gaps to close.",
      },
    ],
  },
  {
    id: 'testing',
    title: 'Penetration testing & assessments',
    intro: 'Find the weaknesses before an attacker does.',
    services: [
      {
        title: 'Penetration testing',
        featured: true,
        blurb:
          'Network and web testing by a CISO who still hacks. We exploit what we find to show real impact, then write it up for engineers and executives.',
      },
      {
        title: 'Vulnerability assessment',
        featured: true,
        blurb:
          'A broad check of your systems for known vulnerabilities and misconfigurations, with findings validated and ranked by risk so you know what to fix first.',
      },
      {
        title: 'PCI segmentation testing',
        blurb:
          'Testing that confirms your cardholder data environment is really isolated from the rest of your network, documented for your PCI DSS assessment.',
      },
    ],
  },
  {
    id: 'operations',
    title: 'Security operations & defense',
    intro: 'Keep risk down between audits and tests.',
    services: [
      {
        title: 'Vulnerability management',
        featured: true,
        blurb:
          'An ongoing program, not a one-time scan: asset coverage, risk-based priorities, fix deadlines, retesting and reporting leadership can follow.',
      },
      {
        title: 'Security operations',
        featured: true,
        blurb:
          'Build or improve how your team detects and responds: logging, alert tuning, detection coverage, playbooks and incident response.',
      },
      {
        title: 'Dark web monitoring',
        featured: true,
        blurb:
          'Watch for leaked credentials, exposed company data and mentions of your brand, with guidance on what to do when something turns up.',
      },
      {
        title: 'Tabletop exercises',
        blurb:
          'Realistic incident scenarios for IT and leadership teams, from ransomware to AI-driven breaches, with a clear after-action report.',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI security',
    intro: 'Secure the AI you build, and put AI to work for your security team.',
    services: [
      {
        title: 'AI for security teams',
        featured: true,
        blurb:
          'We help your security team use AI for defense and offense: faster alert triage, investigation and reporting for defenders, and AI-assisted recon and testing for red teams. Hands-on, with guardrails for your data.',
      },
      {
        title: 'AI security assessments',
        featured: true,
        blurb:
          'Red teaming for LLM apps and AI agents: prompt injection, tool abuse, data leakage and guardrail testing.',
      },
    ],
  },
];

export const FEATURED_SERVICES = SERVICE_GROUPS.flatMap((g) => g.services).filter((s) => s.featured);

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
