import type { LearningArticle, MessageSourceType } from '../types';

export const DAILY_SAFETY_TIPS: string[] = [
  'Never share your OTP, even with someone claiming to represent a trusted platform.',
  'Enable app-based two-factor authentication (2FA) instead of SMS codes whenever possible.',
  'Turn off live location tagging before posting campus photos so strangers cannot track your routine.',
  'Verify urgent requests from friends via a voice call or a separate trusted channel — accounts get cloned.',
  'Use a unique password for your university email so one social media leak never compromises your campus account.',
  'Before reporting or blocking an abusive account, capture dated screenshots and copy the profile URL.',
];

export const SUGGESTED_AI_PROMPTS: string[] = [
  'How do I identify a fake Instagram account?',
  'Someone is impersonating me online. What should I do?',
  'How can I protect my personal information?',
  'How do I respond to cyberbullying?',
  'How can I recognize phishing messages?',
];

export interface PrivacyTopic {
  id: string;
  title: string;
  summary: string;
  tips: string[];
  example: {
    label: string;
    detail: string;
  };
}

export const PRIVACY_TOPICS: PrivacyTopic[] = [
  {
    id: 'personal-info',
    title: 'Personal Information Protection',
    summary:
      'Limit what strangers and data brokers can learn from your bio, posts, and tagged photos.',
    tips: [
      'Avoid posting photos of student ID cards, boarding passes, dorm room keys, or class schedules.',
      'Remove your personal phone number and primary email from public social profiles.',
      'Review what information is visible when someone views your profile while logged out.',
    ],
    example: {
      label: 'Campus ID Photo Risk',
      detail:
        'A "first week on campus" photo showing your student ID barcode or dorm building number can be used for social engineering or impersonation.',
    },
  },
  {
    id: 'privacy-settings',
    title: 'Social Media Privacy Settings',
    summary:
      'Configure who can view your stories, tag you, send message requests, and search your profile.',
    tips: [
      'Switch accounts to private if you only want approved friends to see personal updates.',
      'Require manual approval before tagged photos appear on your profile grid.',
      'Restrict DM requests from non-followers and disable "discoverable by phone number or email."',
    ],
    example: {
      label: 'Tag & Mention Controls',
      detail:
        'Disabling automatic tag publishing stops spam and scam accounts from attaching your handle to fake giveaway posts.',
    },
  },
  {
    id: 'strong-passwords',
    title: 'Strong Passwords & Passkeys',
    summary:
      'Password reuse is the fastest way a single data breach turns into multiple hijacked accounts.',
    tips: [
      'Use a unique 14+ character passphrase for every social account and email inbox.',
      'Never reuse your university portal password on third-party apps or campus club sites.',
      'Store credentials in a reputable password manager or switch to hardware-backed passkeys.',
    ],
    example: {
      label: 'Passphrase Pattern',
      detail:
        'Prefer four unrelated random words (e.g., "cobalt-lantern-meadow-74") over predictable campus names + graduation years.',
    },
  },
  {
    id: 'two-factor',
    title: 'Two-Factor Authentication (2FA)',
    summary:
      '2FA blocks most automated credential-stuffing attacks even if your password leaks.',
    tips: [
      'Use an authenticator app or security key rather than SMS codes where supported.',
      'Save your 2FA backup recovery codes offline in a secure location, not in public cloud notes.',
      'Enable login alerts so you are notified immediately if an unfamiliar device tries to sign in.',
    ],
    example: {
      label: 'Why App 2FA Beats SMS',
      detail:
        'Authenticator apps generate time-based codes locally on your device and are immune to SIM-swap hijacking.',
    },
  },
  {
    id: 'location-sharing',
    title: 'Location-Sharing Risks',
    summary:
      'Real-time location tags reveal where you live, study, and hang out on predictable schedules.',
    tips: [
      'Turn off precise location permissions for social apps unless actively using a map feature.',
      'Post photos from events or study spots after you have already left the location.',
      'Audit Snap Map, Instagram location tags, and fitness apps for home or dorm zone privacy.',
    ],
    example: {
      label: 'Delayed Posting Habit',
      detail:
        'Sharing a coffee-shop study story an hour after leaving keeps your current physical whereabouts private.',
    },
  },
  {
    id: 'digital-footprint',
    title: 'Digital Footprint Hygiene',
    summary:
      'Everything you post, comment, or like shapes how employers, peers, and scammers perceive you.',
    tips: [
      'Search your full name and primary handles periodically to see what is publicly indexed.',
      'Revoke OAuth access for old quiz apps, third-party follower trackers, and unused integrations.',
      'Archive or delete outdated posts that contain sensitive personal opinions or private details.',
    ],
    example: {
      label: 'Third-Party App Audit',
      detail:
        'That "who viewed my profile" app from two years ago may still have read/post permissions on your account until revoked.',
    },
  },
  {
    id: 'account-recovery',
    title: 'Account Recovery Readiness',
    summary:
      'Prepare recovery paths before an emergency so you can regain control quickly if locked out.',
    tips: [
      'Confirm your recovery email is active and protected with its own 2FA.',
      'Keep an up-to-date list of trusted contacts or backup codes in a safe offline folder.',
      'Never use an expiring school email as the sole recovery address for lifelong personal accounts.',
    ],
    example: {
      label: 'Graduation Lockout Prevention',
      detail:
        'Add a personal recovery email before graduation so decommissioned .edu inboxes do not lock you out of accounts.',
    },
  },
];

export const PRIVACY_CHECKLIST_ITEMS: { id: string; label: string }[] = [
  { id: 'chk-2fa', label: 'Enabled authenticator-app 2FA on primary social accounts' },
  { id: 'chk-pw', label: 'Updated reused passwords with unique passphrases' },
  { id: 'chk-loc', label: 'Disabled background precise location sharing in social apps' },
  { id: 'chk-apps', label: 'Revoked unused third-party connected apps and permissions' },
  { id: 'chk-rec', label: 'Verified recovery email and saved offline 2FA backup codes' },
];

export interface ImpersonationSection {
  id: string;
  title: string;
  description: string;
  indicators: string[];
}

export const IMPERSONATION_TOPICS: ImpersonationSection[] = [
  {
    id: 'fake-profiles',
    title: 'Fake Social Media Profiles',
    description:
      'Accounts fabricated with stolen photos or slightly altered handles to deceive classmates and friends.',
    indicators: [
      'Extra underscores, periods, or swapped letters (e.g., `alex_m.uni` vs `alex.m_uni`).',
      'Account created very recently with multiple profile uploads posted on the exact same day.',
      'Follower-to-following ratio looks unnatural (following hundreds of your friends overnight).',
    ],
  },
  {
    id: 'identity-theft',
    title: 'Online Identity Theft',
    description:
      'Attackers gather public photos, bio facts, and campus affiliations to pose as you for money or access.',
    indicators: [
      'Claims of an urgent emergency ("stuck off campus, need a quick transfer").',
      'Requests for verification codes sent to your phone ("I accidentally sent my login code to you").',
      'Creating accounts in your name on platforms you have never joined.',
    ],
  },
  {
    id: 'profile-cloning',
    title: 'Profile Cloning',
    description:
      'Scammers copy your exact profile picture, display name, and bio, then message your followers.',
    indicators: [
      'Friends receive a new friend/follow request claiming "my old account got hacked."',
      'Identical bio text and copied highlight covers with slightly different handle spelling.',
      'Immediate pitch for crypto investments, ticket resales, or urgent favors after reconnecting.',
    ],
  },
  {
    id: 'suspicious-behaviours',
    title: 'Suspicious Account Behaviours',
    description:
      'Behavioural patterns often reveal an impersonator faster than profile appearance alone.',
    indicators: [
      'Refuses to hop on a quick voice/video call or answer a specific question only your friend would know.',
      'Pressures you to move the conversation quickly to WhatsApp, Telegram, or SMS.',
      'Uses generic phrasing or odd grammar inconsistent with how your real friend writes.',
    ],
  },
  {
    id: 'fake-giveaways',
    title: 'Fake Giveaways & Campus Brand Impersonators',
    description:
      'Fraudulent pages posing as student clubs, tech brands, or campus housing offices.',
    indicators: [
      '"You won a giveaway!" DMs asking for a small shipping fee, card details, or login verification.',
      'Lookalike domains outside official university subdomains (e.g., `campus-grant-claim.info`).',
      'Disabled comments on giveaway posts so real users cannot warn others.',
    ],
  },
];

export const IMPERSONATION_STEPS: {
  step: number;
  title: string;
  action: string;
}[] = [
  {
    step: 1,
    title: 'Preserve Evidence First',
    action:
      'Screenshot the fake profile, its exact @handle, bio, and any messages sent to you or friends. Copy the profile URL before it is deleted or renamed.',
  },
  {
    step: 2,
    title: 'Alert Your Network Calmly',
    action:
      'Post a brief story or message telling friends not to accept requests or send money/codes from the fake handle. Share the exact impersonator username to avoid confusion.',
  },
  {
    step: 3,
    title: 'Submit an Official Impersonation Report',
    action:
      'Use the platform’s "Report > Pretending to be someone > Me" flow. Have two or three friends also report the cloned account so moderation queues prioritize it.',
  },
  {
    step: 4,
    title: 'Tighten Your Account Perimeter',
    action:
      'Verify your own 2FA is active, review who can view your follower list, and ask friends to verify financial or OTP requests over a phone call.',
  },
  {
    step: 5,
    title: 'Escalate Severe Cases',
    action:
      'If the impersonator threatens safety, extorts money, or involves campus email/systems, contact university IT security, campus safety, or local authorities with your saved evidence.',
  },
];

export const CYBERBULLYING_TYPES = [
  {
    title: 'Harassment & Repeated Messages',
    description:
      'Persistent unwanted, insulting, or intimidating DMs, comments, or group-chat attacks.',
  },
  {
    title: 'Doxxing & Non-Consensual Sharing',
    description:
      'Publishing private phone numbers, dorm addresses, private chats, or intimate photos without consent.',
  },
  {
    title: 'Exclusion & Coordinated Pile-Ons',
    description:
      'Deliberately isolating someone from class groups or encouraging followers to dogpile a post.',
  },
  {
    title: 'Defamation & Rumor Campaigns',
    description:
      'Spreading manipulated screenshots or false claims to harm a student’s reputation.',
  },
];

export const SCAM_EXAMPLES: {
  id: string;
  label: string;
  sourceType: MessageSourceType;
  text: string;
}[] = [
  {
    id: 'otp-phish',
    label: 'Account Suspension + OTP Phish',
    sourceType: 'dm',
    text: 'URGENT SECURITY NOTICE: Your Instagram account violated copyright rules and will be permanently disabled in 2 hours. Verify ownership now at http://ig-appeal-verify-center.com/login and reply with the 6-digit SMS code sent to your phone.',
  },
  {
    id: 'scholarship-scam',
    label: 'Fake Campus Grant / Scholarship',
    sourceType: 'email',
    text: 'Congratulations! You have been selected for a $1,850 Emergency Student Grant. Funds expire today at 5 PM. Confirm your university portal username, password, and bank routing details via bit.ly/uni-grant-claim-2026 to release payment.',
  },
  {
    id: 'giveaway-dm',
    label: 'Fake Giveaway Winner DM',
    sourceType: 'dm',
    text: 'Hey!! Our verified campus tech club picked your handle as the iPad giveaway winner! Just cover the $4.99 express courier fee using this checkout link within 30 minutes before we pick another winner.',
  },
  {
    id: 'legit-sample',
    label: 'Legitimate Campus Notice (Contrast)',
    sourceType: 'email',
    text: 'Reminder from Campus IT: Annual multi-factor authentication maintenance takes place Sunday from 2:00 AM to 4:00 AM. No action is needed from you, and IT will never ask for your password or MFA codes by email.',
  },
];

export const LEARNING_ARTICLES: LearningArticle[] = [
  {
    id: 'digital-citizenship',
    title: 'Digital Citizenship in Campus Communities',
    category: 'Digital Citizenship',
    readTime: '3 min read',
    summary:
      'How everyday sharing habits, group-chat norms, and consent-first posting keep student communities safe.',
    scenario:
      'Someone posts an embarrassing candid video of a classmate from a dining hall without asking. Within hours, strangers remix it into meme accounts.',
    recommendations: [
      'Ask before posting photos or videos where classmates are clearly identifiable.',
      'Pause before forwarding unverified rumors or private screenshots in large class chats.',
      'Speak up calmly or privately support peers targeted by pile-ons.',
    ],
    keyTakeaway:
      'Consent and verification before sharing protect both your peers’ wellbeing and your own digital reputation.',
  },
  {
    id: 'online-privacy',
    title: 'Locking Down Your Student Privacy Perimeter',
    category: 'Online Privacy',
    readTime: '4 min read',
    summary:
      'Practical steps to separate public campus visibility from sensitive personal details.',
    scenario:
      'A student lists their major, dorm name, birthday, and club schedule publicly. A scammer combines those facts to impersonate campus housing support.',
    recommendations: [
      'Hide your birth year, phone number, and personal email from public profile views.',
      'Audit privacy settings after every major app update — defaults sometimes reset.',
      'Keep separate passwords for social media, banking, and university portals.',
    ],
    keyTakeaway:
      'Small pieces of public context combine into convincing social-engineering hooks when left exposed.',
  },
  {
    id: 'social-media-safety',
    title: 'Safe Networking on Instagram, TikTok, and LinkedIn',
    category: 'Social Media Safety',
    readTime: '3 min read',
    summary:
      'Spot red flags in unsolicited job offers, brand ambassador DMs, and unfamiliar connection requests.',
    scenario:
      'A sleek profile offers $400/week for "campus brand promotion" and asks you to deposit a check and forward half to a "merchandise vendor."',
    recommendations: [
      'Never deposit checks from strangers and send money back — fake checks bounce days later.',
      'Verify brand ambassador or internship offers through official company career pages.',
      'Keep DMs from unknown accounts filtered in message requests.',
    ],
    keyTakeaway:
      'Legitimate employers and campus programs never ask students to pay upfront or forward funds.',
  },
  {
    id: 'cyberbullying-prevention',
    title: 'Responding Safely to Online Harassment',
    category: 'Cyberbullying Prevention',
    readTime: '4 min read',
    summary:
      'A calm, evidence-first workflow when dealing with harassment, dogpiling, or threatening messages.',
    scenario:
      'An anonymous account leaves repeated hostile comments on a student organizer’s posts and threatens to leak their private chats.',
    recommendations: [
      'Do not engage or retaliate — escalating threads often fuel further targeting.',
      'Capture full-screen screenshots showing timestamps, handles, and URLs before blocking.',
      'Use keyword filters, comment limits, and block-all-future-accounts controls.',
      'Reach out to a trusted friend, campus counselor, or dean of students for support.',
    ],
    keyTakeaway:
      'Preserving evidence, muting the noise, and looping in trusted support puts control back in your hands.',
  },
  {
    id: 'phishing-awareness',
    title: 'Anatomy of a Campus Phishing Message',
    category: 'Phishing Awareness',
    readTime: '3 min read',
    summary:
      'Learn how attackers manufacture urgency and spoof familiar login screens to steal student credentials.',
    scenario:
      'You receive an SMS reading "Library overdue fine holds your registration. Clear immediately at uni-library-pay.co."',
    recommendations: [
      'Check the exact root domain carefully — official university portals live on your school’s primary domain.',
      'Navigate to portals directly using bookmarks instead of clicking links inside urgent texts or emails.',
      'Treat any request for a 2FA/OTP code as an immediate red flag.',
    ],
    keyTakeaway:
      'Urgency + unfamiliar link + credential request is the classic phishing triangle.',
  },
  {
    id: 'responsible-sharing',
    title: 'Responsible Content Sharing & Misinformation Checks',
    category: 'Responsible Content Sharing',
    readTime: '3 min read',
    summary:
      'How to avoid amplifying manipulated media, scam links, or private personal data.',
    scenario:
      'A viral post claims "University canceling all Friday exams — click here for the updated PDF" linking to a credential-harvesting page.',
    recommendations: [
      'Confirm breaking campus announcements on official university channels before reposting.',
      'Strip tracking parameters or hidden metadata when sharing public resources.',
      'Report scam or compromised friend posts quickly so fewer classmates fall for them.',
    ],
    keyTakeaway:
      'A 10-second source check prevents you from accidentally spreading scams to your network.',
  },
];
