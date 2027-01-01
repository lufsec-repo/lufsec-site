export interface Question {
  q: string;
  options: string[];
  answer: number; // position in options, from 0
}

export const AWARENESS_QUIZ: Question[] = [
  {
    q: 'What is the primary goal of a phishing attack?',
    options: [
      'To trick users into revealing sensitive information.',
      'To improve email security.',
      'To help users reset their passwords.',
      'To send newsletters and updates.',
    ],
    answer: 0,
  },
  {
    q: 'What is the best practice when leaving your workstation unattended?',
    options: [
      'Logging out completely every time.',
      'Turning off the monitor.',
      'Locking the screen before stepping away.',
      'Minimizing all windows for privacy.',
    ],
    answer: 2,
  },
  {
    q: 'Why should you avoid using "password123" or similar weak passwords?',
    options: [
      'They are difficult to remember.',
      'They are easy to guess and compromise security.',
      'They take too long to type.',
      'They require frequent updates.',
    ],
    answer: 1,
  },
  {
    q: 'What is the purpose of Multi-Factor Authentication (MFA)?',
    options: [
      'To allow users to share login credentials safely.',
      'To provide an extra layer of security by requiring multiple forms of verification.',
      'To speed up login processes.',
      'To store passwords securely.',
    ],
    answer: 1,
  },
  {
    q: 'What should you do if you receive an email that seems suspicious or too urgent?',
    options: [
      'Click on the link to verify its legitimacy.',
      'Respond quickly to prevent issues.',
      'Ignore it, as it\'s probably a mistake.',
      'Verify the sender\'s identity and report it if necessary.',
    ],
    answer: 3,
  },
  {
    q: 'Why is plugging in an unknown USB drive a security risk?',
    options: [
      'It could contain malware that compromises your system.',
      'It could slow down your computer.',
      'It might be formatted incorrectly.',
      'It could erase your existing data.',
    ],
    answer: 0,
  },
  {
    q: 'If you suspect a security incident, what is the best course of action?',
    options: [
      'Report it immediately to IT or security personnel.',
      'Try to fix it yourself.',
      'Wait to see if it happens again.',
      'Ignore it unless it affects your work.',
    ],
    answer: 0,
  },
  {
    q: 'What makes a strong password?',
    options: [
      'A mix of uppercase and lowercase letters, numbers, and symbols.',
      'Your birthdate or your pet\'s name for easy recall.',
      'Keeping it short for convenience.',
      'Using the same password for all accounts.',
    ],
    answer: 0,
  },
  {
    q: 'Which of the following actions can help prevent cyber threats?',
    options: [
      'Regularly updating your software and systems.',
      'Using the same password for all accounts.',
      'Clicking on all links in emails to check their validity.',
      'Disabling security features for faster performance.',
    ],
    answer: 0,
  },
  {
    q: 'Who is responsible for cybersecurity in an organization?',
    options: [
      'Only the IT department.',
      'Only senior management.',
      'Every employee in the organization.',
      'Only employees handling sensitive data.',
    ],
    answer: 2,
  },
];
