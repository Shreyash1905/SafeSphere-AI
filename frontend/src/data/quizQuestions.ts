import type { QuizCategory, QuizQuestion } from '../types';

export const QUIZ_CATEGORIES: QuizCategory[] = [
  'Online Privacy',
  'Phishing Awareness',
  'Impersonation',
  'Cyberbullying',
  'Account Security',
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Online Privacy',
    question:
      'You just got your new student ID card and want to share a photo on your story. What is the safest approach?',
    options: [
      'Post the full card clearly so friends know you arrived on campus.',
      'Blur or omit the card entirely so your ID number, barcode, and full details stay private.',
      'Post it only if you add a sticker over the university logo.',
      'Share it in a public post with your dorm building tagged.',
    ],
    correctIndex: 1,
    explanation:
      'Student IDs often display barcodes, ID numbers, and campus access details that attackers can exploit for impersonation or unauthorized access.',
  },
  {
    id: 'q2',
    category: 'Online Privacy',
    question:
      'Why is delaying location-tagged posts until after you leave a venue a smart privacy habit?',
    options: [
      'It boosts algorithm reach for evening posts.',
      'It prevents strangers from knowing your exact real-time physical location and daily routine.',
      'Social media apps forbid real-time tags on college campuses.',
      'It reduces battery consumption while uploading.',
    ],
    correctIndex: 1,
    explanation:
      'Real-time location tags expose where you are at that exact moment and over time reveal predictable campus routines.',
  },
  {
    id: 'q3',
    category: 'Online Privacy',
    question:
      'What should you check regularly in your social media "Connected Apps" or "Permissions" settings?',
    options: [
      'Whether your friends installed the same games.',
      'Old third-party apps or quiz logins that still hold access to your profile data.',
      'How many emojis you used in past captions.',
      'Your screen brightness settings.',
    ],
    correctIndex: 1,
    explanation:
      'Revoking unused third-party OAuth integrations stops dormant or compromised apps from reading your profile or posting spam.',
  },
  {
    id: 'q4',
    category: 'Phishing Awareness',
    question:
      'You get a DM claiming your account will be deleted in 2 hours unless you log in via a link and enter your SMS verification code. What should you do?',
    options: [
      'Click quickly so you do not lose your account.',
      'Reply asking if they are really from support.',
      'Do not click the link or share any code; verify account status directly inside the official app.',
      'Forward the link to friends to see if it works for them.',
    ],
    correctIndex: 2,
    explanation:
      'Artificial urgency plus an external login link and OTP request is a classic phishing attack. Always check security alerts inside the official app itself.',
  },
  {
    id: 'q5',
    category: 'Phishing Awareness',
    question:
      'Which detail in an email claiming to be from your university IT helpdesk is the strongest phishing indicator?',
    options: [
      'It arrives on a weekday morning.',
      'It uses a lookalike domain like `campus-portal-verify.net` and asks for your password.',
      'It includes a short FAQ about Wi-Fi.',
      'It is signed "IT Support Team".',
    ],
    correctIndex: 1,
    explanation:
      'Legitimate university IT teams use official campus domains and never ask you to submit your password through external verification links.',
  },
  {
    id: 'q6',
    category: 'Phishing Awareness',
    question:
      'A "brand ambassador" message promises $500/week and asks you to deposit a photo of a check and send $200 back for starter supplies. What is this?',
    options: [
      'Standard influencer onboarding.',
      'A fake check / advance-fee scam where the check will later bounce.',
      'A harmless tax withholding procedure.',
      'An encrypted payment test.',
    ],
    correctIndex: 1,
    explanation:
      'Banks may make check funds temporarily visible before clearing. Days later, the fake check bounces and you lose any money you sent.',
  },
  {
    id: 'q7',
    category: 'Impersonation',
    question:
      'A friend’s duplicate Instagram account messages you saying "I got locked out, can you receive a 6-digit login code for me?" What is happening?',
    options: [
      'Instagram requires friends to verify password resets by forwarding SMS codes.',
      'An impersonator is trying to steal the password-reset code for YOUR account.',
      'Your friend needs help updating their profile photo.',
      'Your carrier sent a routine promotional code.',
    ],
    correctIndex: 1,
    explanation:
      'That 6-digit code is actually your own account’s password reset or 2FA code. Sharing it lets the attacker take over your account.',
  },
  {
    id: 'q8',
    category: 'Impersonation',
    question:
      'If someone creates a cloned account using your photos and name, what is the best first step before blocking them?',
    options: [
      'Comment angrily on every post on the fake profile.',
      'Take screenshots of the profile, handle, messages, and copy the profile URL as evidence.',
      'Create a second fake account to impersonate them back.',
      'Delete your own authentic account immediately.',
    ],
    correctIndex: 1,
    explanation:
      'Saving screenshots and the exact profile URL ensures you still have documentation for platform reporting or campus safety if the impersonator blocks you or deletes the page.',
  },
  {
    id: 'q9',
    category: 'Impersonation',
    question:
      'Which combination of signs strongly suggests a social media profile is cloned?',
    options: [
      'Private account with posts spanning several years.',
      'Nearly identical handle with an extra dot/underscore, all photos uploaded on the same day, and urgent money DMs.',
      'A verified campus organization badge.',
      'Consistent posts from different semesters.',
    ],
    correctIndex: 1,
    explanation:
      'Cloned profiles typically mimic handles closely, batch-upload stolen photos at once, and quickly pivot to scams.',
  },
  {
    id: 'q10',
    category: 'Cyberbullying',
    question:
      'You are receiving repeated harassing comments from an account in a class group. What is the healthiest immediate response?',
    options: [
      'Insult them back publicly so others take your side.',
      'Save dated screenshots as evidence, block/report the account, and reach out to trusted support.',
      'Stay silent forever and avoid telling anyone.',
      'Share their private contact info as payback.',
    ],
    correctIndex: 1,
    explanation:
      'Retaliation can escalate harassment and complicate reporting. Preserving evidence, using platform safety controls, and seeking trusted support protects your safety.',
  },
  {
    id: 'q11',
    category: 'Cyberbullying',
    question:
      'Why is preserving uncropped screenshots important when experiencing online harassment?',
    options: [
      'Cropped photos look less aesthetic.',
      'Uncropped screenshots retain timestamps, handles, and context needed by platform moderators or campus officials.',
      'Platforms only accept 4K images.',
      'It automatically deletes the bully’s account.',
    ],
    correctIndex: 1,
    explanation:
      'Full screenshots showing the sender’s handle, date/time, and exact wording provide clear, verifiable records if harassment continues.',
  },
  {
    id: 'q12',
    category: 'Cyberbullying',
    question:
      'What makes bystander support effective when a classmate is being targeted online?',
    options: [
      'Sharing the humiliating post so more people see it.',
      'Reporting the abusive content, refusing to amplify it, and checking in privately with the target.',
      'Starting a rumor thread about the bully.',
      'Commenting "lol" to keep things light.',
    ],
    correctIndex: 1,
    explanation:
      'Private support and quiet reporting reduce isolation for the targeted student without feeding attention to the harasser.',
  },
  {
    id: 'q13',
    category: 'Account Security',
    question:
      'Which two-factor authentication (2FA) method provides the strongest protection for social media accounts?',
    options: [
      'A security question like "What is your mascot?"',
      'An authenticator app or hardware passkey rather than SMS text codes alone.',
      'Using the same 4-digit PIN on every site.',
      'Emailing codes to a shared club inbox.',
    ],
    correctIndex: 1,
    explanation:
      'Authenticator apps and passkeys are resistant to SIM-swapping and SMS interception attacks.',
  },
  {
    id: 'q14',
    category: 'Account Security',
    question:
      'Why should you avoid using your graduating `.edu` email as the only recovery address for personal social accounts?',
    options: [
      '`.edu` emails cannot receive verification links.',
      'University email access may expire after graduation, locking you out of password resets.',
      '`.edu` addresses make your profile public automatically.',
      'Passwords must be shorter on `.edu` accounts.',
    ],
    correctIndex: 1,
    explanation:
      'Once an academic email is deactivated post-graduation, recovering locked accounts becomes much harder. Always attach a secure personal recovery address.',
  },
  {
    id: 'q15',
    category: 'Account Security',
    question:
      'You notice a login alert from an unfamiliar city in your account security settings. What should you do first?',
    options: [
      'Ignore it if your feed still looks normal.',
      'Revoke unfamiliar active sessions, change your password to a unique one, and verify 2FA is enabled.',
      'Post publicly asking who logged into your account.',
      'Disable 2FA so it stops sending alerts.',
    ],
    correctIndex: 1,
    explanation:
      'Signing out unknown sessions, rotating to a fresh unique password, and securing 2FA cuts off unauthorized access immediately.',
  },
];
