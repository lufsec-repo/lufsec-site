// Course pages at /training/<slug>/. Outside training catalogs link here (through
// the old /products/... URLs in public/_redirects), so keep slugs and titles stable.
// To move a course, set `udemy` (or change `href`): the catalog links keep working.
import { AWARENESS_QUIZ, type Question } from './quiz';
import { AWARENESS_VIDEO, CAREER_GUIDE_PDF, COURSES, FREE, INTRO_IOT_VIDEO } from './site';

export interface Training {
  slug: string;
  title: string;
  level: string;
  free: boolean;
  summary: string;
  outcomes: string[];
  who: string;
  udemy?: string;
  href: string; // used until `udemy` is set
  cta: string;
  forTeams?: boolean; // show the small-business offer
  download?: string; // ask for an email first, then open this page
  pdf?: string; // file offered on /training/<slug>/download/
  video?: string; // YouTube video ID, played on the page instead of linking out
  lessons?: string[]; // chapters of the video, in order
  note?: string; // shown under the video
  next?: { title: string; text: string; href: string }; // paid course offered after the video
  quiz?: Question[]; // shown under the video
}

const course = (topic: string) => COURSES.find((c) => c.topic === topic)!;
const free = (title: string) => FREE.find((f) => f.title === title)!;

export const TRAINING: Training[] = [
  {
    slug: 'security-awareness-training',
    title: 'Security Awareness Training for Corporate Users',
    level: 'Basic',
    free: true,
    summary:
      'Free training that helps employees spot, prevent and report cyber threats, from phishing emails to unsafe computing habits. Ends with a short quiz.',
    outcomes: [
      'Recognize common threats, including phishing and social engineering',
      'Apply safe computing practices',
      'Know how to report and respond to a suspected incident',
      'Build a culture of security awareness across your organization',
    ],
    who: 'All employees, from entry level to executives. No experience needed.',
    href: free('Security Awareness Training for Corporate Users').href,
    cta: 'Start the free course',
    forTeams: true,
    video: AWARENESS_VIDEO || undefined,
    quiz: AWARENESS_QUIZ,
  },
  {
    slug: 'intro-iot-hacking',
    title: 'Introduction to IoT Hacking',
    level: 'Basic',
    free: true,
    summary:
      'A free starter course on how connected devices get attacked: how IoT works, the OWASP IoT risks, common attacks, a smart bulb hacking lab and the countermeasures that stop them.',
    outcomes: [
      'Explain how IoT devices, protocols and communication models work',
      'Recognize common IoT attacks and the OWASP Internet of Things risks',
      'Follow a hacking methodology, with a smart bulb as the example',
      'Know the countermeasures that protect devices',
    ],
    who: 'Beginners with a basic interest in cybersecurity.',
    href: free('Introduction to IoT Hacking').href,
    cta: 'Start the free course',
    video: INTRO_IOT_VIDEO || undefined,
    lessons: [
      'Introduction',
      'What You Should Know',
      'How the Internet of Things Works',
      'IoT Technologies and Protocols',
      'Communication Models',
      'IoT Challenges',
      'OWASP Internet of Things',
      'IoT Attack Areas',
      'Most Common IoT Attacks',
      'Hacking Methodology for IoT',
      'Hacking Smart Bulbs (Theory)',
      'Hacking Smart Bulbs (Lab)',
      'Securing IoT Devices',
      'Conclusion',
    ],
    note: 'Recorded in 2019. The fundamentals still apply, but tools and product versions have changed since.',
    next: {
      title: 'IoT Hacking, Pentesting, and Exploitation',
      text: 'Ready for hands-on work? The full course takes you through hardware and software attacks on IoT devices, from recon to exploitation.',
      href: course('IoT Hacking').udemy,
    },
  },
  {
    slug: 'prompt-hacking-for-llms-intro',
    title: 'Introduction to Prompt Hacking for Large Language Models (LLMs)',
    level: 'Basic',
    free: false,
    summary:
      'Hands-on prompt injection for people new to AI security. Attack AI apps in live labs, then learn how to defend them.',
    outcomes: [
      'Run prompt injection attacks against live lab targets',
      'Map findings to the OWASP Top 10 for LLM Applications and MITRE ATLAS',
      'Implement defenses against the weaknesses you find',
      "Assess an organization's AI assistants",
    ],
    who: 'Security and software professionals. No AI or machine learning background needed.',
    udemy: course('AI Security').udemy,
    href: course('AI Security').thinkific,
    cta: 'View course',
  },
  {
    slug: 'iot-hacking',
    title: 'IoT Hacking, Pentesting, and Exploitation',
    level: 'Advanced',
    free: false,
    summary:
      'Learn to test connected devices through their hardware, firmware and wireless interfaces, with hands-on labs from recon to exploitation.',
    outcomes: [
      'Exploit hardware interfaces such as UART, JTAG and SPI',
      'Extract and reverse engineer firmware',
      'Analyze and attack wireless protocols',
      'Identify vulnerabilities and build threat models',
    ],
    who: 'Security professionals, penetration testers and students with basic networking and Linux.',
    udemy: course('IoT Hacking').udemy,
    href: course('IoT Hacking').thinkific,
    cta: 'View course',
  },
  {
    slug: 'car-hacking',
    title: 'Car Hacking 101: From Key Fob Cracking to Full System Exploitation',
    level: 'Intermediate',
    free: false,
    summary:
      'Automotive security from the ground up: vehicle networks, key fobs, mobile apps and firmware, taught with video lessons and hands-on labs.',
    outcomes: [
      'Understand vehicle architecture and ECU communication',
      'Analyze and attack CAN, LIN and UDS',
      'Test key fobs, GPS, RFID and WiFi',
      'Apply an automotive penetration testing methodology',
    ],
    who: 'Learners with basic networking and cybersecurity knowledge. Linux helps.',
    udemy: course('Car Hacking').udemy,
    href: course('Car Hacking').thinkific,
    cta: 'View course',
  },
  {
    slug: 'llm-security-cheat-sheet',
    title: 'LLM Prompt Injection Cheat Sheet',
    level: 'Basic',
    free: true,
    summary:
      'A free four-page guide to testing AI apps for prompt injection: five attack classes with example prompts, plus mitigations and a responsible testing checklist.',
    outcomes: [
      'Recognize the five major prompt injection attack classes',
      'Test LLM apps with ready-to-use prompts',
      'Understand the trust-boundary model for AI systems',
      'Apply mitigations and a testing checklist',
    ],
    who: 'Security engineers, penetration testers and developers.',
    href: free('LLM Prompt Injection Cheat Sheet').href,
    cta: 'Get the free cheat sheet',
    download: '/training/llm-security-cheat-sheet/download/',
  },
  {
    slug: 'cyber-security-career-guide',
    title: 'Starting Your Cyber Security Career Guide',
    level: 'Beginner',
    free: true,
    summary:
      'A free e-book by LufSec founder Luciano Ferrari on getting into cybersecurity or moving into it from another field.',
    outcomes: [
      'Understand the career landscape and entry paths',
      'Find the tools, resources and certifications that help',
      'Apply practical strategies to start and grow your career',
    ],
    who: 'Anyone starting or changing to a cybersecurity career.',
    href: free('Starting Your Cyber Security Career Guide').href,
    cta: 'Get the free guide',
    download: CAREER_GUIDE_PDF ? '/training/cyber-security-career-guide/download/' : undefined,
    pdf: CAREER_GUIDE_PDF || undefined,
  },
];
