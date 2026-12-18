import type { SafetyTopicId } from '../types';

export interface TopicNavItem {
  id: SafetyTopicId;
  label: string;
  subtitle: string;
  welcomePrompts: string[];
}

export const SAFETY_TOPIC_NAV: TopicNavItem[] = [
  {
    id: 'privacy',
    label: 'Privacy Protection',
    subtitle: 'Passwords, 2FA, privacy settings, and location safety',
    welcomePrompts: [
      'How can I protect my personal information on social media?',
      'Should I use an authenticator app or SMS for 2FA?',
      'What privacy settings should college students enable first?',
    ],
  },
  {
    id: 'impersonation',
    label: 'Impersonation Awareness',
    subtitle: 'Spot cloned profiles, fake giveaways, and report accounts',
    welcomePrompts: [
      'Someone created a fake account using my photos. What should I do?',
      'How do I tell if a friend’s account has been cloned?',
      'How do fake giveaway scams target students?',
    ],
  },
  {
    id: 'cyberbullying',
    label: 'Cyberbullying Support',
    subtitle: 'Save evidence safely, block harassment, and find support',
    welcomePrompts: [
      'How should I handle cyberbullying or online harassment?',
      'What evidence should I save before blocking an abusive account?',
      'How can I support a classmate being targeted online?',
    ],
  },
  {
    id: 'scam-detection',
    label: 'Scam Detection',
    subtitle: 'Scan suspicious DMs, emails, OTP requests, and links',
    welcomePrompts: [
      'Can you help identify a phishing message?',
      'Why do scammers ask me to forward a 6-digit SMS code?',
      'What makes a campus scholarship email suspicious?',
    ],
  },
];

export const WELCOME_SUGGESTED_PROMPTS: string[] = [
  'How can I protect my online privacy?',
  'Someone created a fake account using my photos.',
  'How should I handle cyberbullying?',
  'Can you help identify a phishing message?',
];
