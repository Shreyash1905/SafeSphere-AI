export type LearningHubCategory =
  | 'Digital Citizenship'
  | 'Online Privacy'
  | 'Cyberbullying Awareness'
  | 'Phishing and Scam Awareness'
  | 'Responsible Social Media Usage'
  | 'Digital Footprint';

export interface LearningHubTopic {
  id: string;
  title: string;
  category: LearningHubCategory;
  readTime: string;
  shortDescription: string;
  overview: string;
  whyItMatters: string[];
  realWorldScenario: {
    situation: string;
    lesson: string;
  };
  actionableSteps: string[];
  mistakesToAvoid: string[];
  keyTakeaway: string;
}

export const LEARNING_HUB_CATEGORIES: LearningHubCategory[] = [
  'Digital Citizenship',
  'Online Privacy',
  'Cyberbullying Awareness',
  'Phishing and Scam Awareness',
  'Responsible Social Media Usage',
  'Digital Footprint',
];

export const LEARNING_HUB_TOPICS: LearningHubTopic[] = [
  {
    id: 'dc-consent-first-sharing',
    title: 'Consent-First Sharing & Group Chat Ethics',
    category: 'Digital Citizenship',
    readTime: '4 min read',
    shortDescription:
      'Why asking before posting classmates, respecting private group chats, and setting community norms protect everyone on campus.',
    overview:
      'Digital citizenship means treating online spaces with the same respect, accountability, and empathy you owe people in person. On college campuses, screenshots, candid videos, and class group chats travel far beyond their original audience within seconds.',
    whyItMatters: [
      'A candid video recorded in a dining hall or dorm lounge can quickly be stripped of context and reposted to anonymous campus meme pages.',
      'Forwarding private group-chat messages without consent erodes trust across clubs, residence halls, and study groups.',
      'Respecting boundaries online helps prevent minor misunderstandings from escalating into lasting reputational harm.',
    ],
    realWorldScenario: {
      situation:
        'During an exhausting finals week, someone films a classmate asleep in the library and posts it to a public story for laughs. Within an hour, a campus meme account downloads and reposts it with mocking captions.',
      lesson:
        'Even jokes made among friends become public harassment once shared on open feeds. Checking for consent—and refusing to reshare—stops harm at the source.',
    },
    actionableSteps: [
      'Ask explicitly before posting photos or videos where classmates are clearly recognizable, especially in dorms, gyms, or private events.',
      'Never screenshot and forward private DMs, close-friends stories, or venting messages into larger class or club chats.',
      'If a friend shares an unconsented photo of someone else, privately ask them to take it down rather than amplifying it.',
      'Use alt text, clear context, and respectful disagreement when debating campus issues in public threads.',
    ],
    mistakesToAvoid: [
      'Assuming "everyone posts like this" makes non-consensual filming acceptable.',
      'Sharing sensitive rumors in huge course Discord or WhatsApp servers without verifying facts.',
    ],
    keyTakeaway:
      'Good digital citizenship starts with a two-second pause: would the people in this post or screenshot be comfortable seeing it shared publicly?',
  },
  {
    id: 'dc-misinformation-verification',
    title: 'Evaluating Campus News & Viral Claims Before Reposting',
    category: 'Digital Citizenship',
    readTime: '3 min read',
    shortDescription:
      'Practical fact-checking habits to avoid spreading manipulated screenshots, fake campus alerts, and rage-bait posts.',
    overview:
      'Campus rumors, fabricated screenshots, and urgent hoax alerts are engineered to trigger fast emotional reactions before you verify the source. Pausing to check primary sources keeps you from unintentionally misleading your peers or spreading malicious links.',
    whyItMatters: [
      'Hoax posts about canceled exams, campus safety incidents, or financial aid changes often link to credential-harvesting phishing pages.',
      'Manipulated tweet/DM screenshots are trivial to generate and frequently used to target student leaders or clubs.',
      'Once you repost false information, corrections rarely reach the same number of people.',
    ],
    realWorldScenario: {
      situation:
        'A viral story claims the university is issuing $500 emergency transit stipends today only, linking to a third-party Google Form asking for student portal logins.',
      lesson:
        'Legitimate campus announcements are always published on official university domains or verified student-affairs channels—never exclusively through reposted screenshots.',
    },
    actionableSteps: [
      'Check the primary source: look up the official university website, registrar email, or verified department handle before sharing.',
      'Inspect dates, URLs, and image cropping on viral screenshots—missing timestamps or mismatched fonts are common fabrication clues.',
      'Read past sensational headlines to see whether credible reporting or official notices back up the claim.',
      'If you accidentally shared inaccurate info, delete the post and share a brief correction.',
    ],
    mistakesToAvoid: [
      'Reposting urgent warnings or giveaway links solely because a friend or classmate already shared them.',
      'Confusing parody or fan accounts with verified university or news handles.',
    ],
    keyTakeaway:
      'Verification before amplification protects both your credibility and your campus network from hoaxes and scams.',
  },
  {
    id: 'op-profile-hardening',
    title: 'Locking Down Social Profiles, Tags & Location Data',
    category: 'Online Privacy',
    readTime: '5 min read',
    shortDescription:
      'Configure visibility, tag approval, contact discovery, and location settings so strangers cannot map your daily routine.',
    overview:
      'Default social media settings prioritize discoverability over privacy. When your bio, tagged photos, follower list, and live location tags are all public, strangers and scammers can piece together where you live, study, and hang out.',
    whyItMatters: [
      'Real-time location stickers and Snap Map sharing reveal predictable dorm and library routines.',
      'Public phone-number or email discoverability lets data brokers and spam bots link your real identity to every handle you own.',
      'Unrestricted tagging allows scam accounts to attach your username to fake giveaway or crypto spam posts.',
    ],
    realWorldScenario: {
      situation:
        'A first-year student posts a move-in photo showing their dorm room key tag and building name, plus daily coffee-shop stories with live location stickers.',
      lesson:
        'Individual details feel harmless on their own, but combined they give strangers exact physical location patterns and personal verification details.',
    },
    actionableSteps: [
      'Set personal social accounts to Private and review your follower list periodically to remove unknown accounts.',
      'Enable manual approval for tagged photos and mentions before they appear on your profile.',
      'Disable "allow people to find me by phone number or email" in privacy and discoverability settings.',
      'Turn off precise background location access for social apps, and post location-tagged photos only after you have left the venue.',
    ],
    mistakesToAvoid: [
      'Assuming private accounts stay private after major app updates—re-check settings twice a semester.',
      'Posting photos of student IDs, boarding passes, mail packages, or dorm keys.',
    ],
    keyTakeaway:
      'Privacy works in layers: tightening audience controls, tag approvals, and delayed location sharing closes off most passive tracking.',
  },
  {
    id: 'op-passkeys-2fa-hygiene',
    title: 'Unique Passwords, Passkeys & App-Based 2FA',
    category: 'Online Privacy',
    readTime: '4 min read',
    shortDescription:
      'Stop credential-stuffing and SIM-swap takeovers with password managers, passkeys, and authenticator apps.',
    overview:
      'Most social media account takeovers happen not because a hacker guessed your password, but because the same password was leaked in an unrelated data breach. Combining unique credentials with strong two-factor authentication makes hijacking vastly harder.',
    whyItMatters: [
      'Automated bots test leaked email-and-password pairs from old breaches across Instagram, TikTok, Discord, and university portals.',
      'If your social media shares a password with your school inbox, a single breach can compromise financial aid, grades, and cloud drives.',
      'SMS login codes can be intercepted through SIM-swapping or social engineering, whereas authenticator apps and passkeys stay bound to your device.',
    ],
    realWorldScenario: {
      situation:
        'A student uses the same password for a campus club site and their main Instagram account. Months later, the club site suffers a breach, and attackers log into Instagram overnight to message followers with crypto scams.',
      lesson:
        'Unique passwords isolate breaches to a single service, while authenticator-app 2FA stops attackers even if they obtain your password.',
    },
    actionableSteps: [
      'Use a reputable password manager to generate unique 14+ character passwords for every account—never reuse your university password.',
      'Switch from SMS 2FA to an authenticator app or hardware-backed passkey wherever supported.',
      'Store your 2FA backup recovery codes offline in a secure folder, and attach a personal recovery email alongside your .edu address.',
      'Review active login sessions and revoke old third-party OAuth app connections every few months.',
    ],
    mistakesToAvoid: [
      'Using predictable patterns like your campus mascot plus graduation year across multiple accounts.',
      'Relying solely on an expiring university email as the recovery method for lifelong accounts.',
    ],
    keyTakeaway:
      'Unique passwords stop breach domino effects, and app-based 2FA or passkeys lock the door even when credentials leak.',
  },
  {
    id: 'cb-evidence-and-response',
    title: 'Responding Calmly & Preserving Evidence During Harassment',
    category: 'Cyberbullying Awareness',
    readTime: '5 min read',
    shortDescription:
      'Step-by-step guidance on documenting abusive messages safely, cutting off contact, and avoiding escalation traps.',
    overview:
      'Online harassment—whether repeated hostile DMs, rumor campaigns, or coordinated comment pile-ons—is designed to overwhelm and isolate you. Taking structured, calm steps protects both your mental wellbeing and any evidence needed for platform or campus reports.',
    whyItMatters: [
      'Blocking an account immediately without saving screenshots can erase proof of harassment if the perpetrator deletes their profile or changes handles.',
      'Arguing back in public comment sections often feeds algorithms and encourages additional bystanders to pile on.',
      'Doxxing or non-consensual image sharing requires rapid reporting and trusted adult or campus intervention.',
    ],
    realWorldScenario: {
      situation:
        'An anonymous account starts leaving threatening comments on a student organizer’s posts and threatens to publish screenshots of private group chats.',
      lesson:
        'Capturing full context first—handles, URLs, and timestamps—followed by muting, reporting, and looping in campus support puts control back in your hands.',
    },
    actionableSteps: [
      'Capture uncropped screenshots showing the sender’s exact @handle, profile URL, message content, and visible dates/times before blocking.',
      'Do not retaliate or debate in public threads; pause notifications and step away from the screen if you feel overwhelmed.',
      'Use platform controls: block the account (including "block new accounts they may create"), restrict replies, and enable keyword comment filters.',
      'Submit an in-app harassment report and share your evidence with a trusted friend, resident advisor, campus counselor, or Dean of Students.',
    ],
    mistakesToAvoid: [
      'Deleting all abusive messages before taking screenshots if you plan to report the account.',
      'Handling threats of physical harm, extortion, or stalking alone without alerting campus safety or local authorities.',
    ],
    keyTakeaway:
      'Document first, disengage from the perpetrator, lock down your filters, and bring trusted campus or personal support into your corner.',
  },
  {
    id: 'cb-bystander-support',
    title: 'Being an Effective Ally Against Online Pile-Ons',
    category: 'Cyberbullying Awareness',
    readTime: '3 min read',
    shortDescription:
      'How bystanders can de-escalate targeted harassment, support affected peers privately, and avoid amplifying abuse.',
    overview:
      'Most cyberbullying escalates because onlookers either stay silent or unintentionally boost the attacker by replying, quote-posting, or watching. Constructive bystanders can meaningfully reduce harm without starting another public argument.',
    whyItMatters: [
      'Quote-tweeting or arguing under an abusive post boosts engagement signals and pushes the target’s name into more feeds.',
      'Targets of coordinated harassment frequently feel isolated and unsure whether anyone supports them.',
      'Multiple independent user reports help platform moderation systems flag coordinated abuse faster.',
    ],
    realWorldScenario: {
      situation:
        'A student’s class project video gets mockingly reposted on a campus confession page, triggering dozens of cruel comments.',
      lesson:
        'Reporting the post directly and checking in privately with the classmate helps far more than leaving angry replies under the confession thread.',
    },
    actionableSteps: [
      'Report harassing posts, impersonation pages, and doxxing threads directly through platform safety tools instead of commenting on them.',
      'Send a brief, supportive private message to the targeted peer offering help with reporting or gathering screenshots.',
      'Avoid sharing screenshots of the drama in other group chats, even to criticize the bully.',
      'Help targeted friends review their comment filters, private-account toggles, and campus counseling resources.',
    ],
    mistakesToAvoid: [
      'Retaliating with insults against the harasser, which often triggers worse backlash against the original victim.',
      'Assuming someone else already reported the post.',
    ],
    keyTakeaway:
      'Quietly reporting abuse and showing up privately for targeted classmates reduces harm without fueling the algorithm.',
  },
  {
    id: 'ps-phishing-anatomy',
    title: 'Spotting Phishing Links, Fake Logins & OTP Traps',
    category: 'Phishing and Scam Awareness',
    readTime: '4 min read',
    shortDescription:
      'Decode lookalike domains, artificial urgency, and 6-digit verification code scams before your account is hijacked.',
    overview:
      'Phishing attacks succeed by creating sudden panic or excitement—an account suspension warning, a library fine, or a surprise scholarship—so you click a lookalike link or hand over a login code without checking carefully.',
    whyItMatters: [
      'Modern phishing kits mimic Instagram, Microsoft 365, and university SSO login pages down to the logo and font.',
      'Scammers frequently pose as friends whose accounts were already hacked, asking you to screenshot or forward a "verification link" or 6-digit SMS code.',
      'Forwarding a password-reset link or OTP lets an attacker take over your account immediately.',
    ],
    realWorldScenario: {
      situation:
        'You receive a DM from an old acquaintance: "Hey, I got locked out of my account and accidentally put your number as recovery—can you screenshot the link Instagram just texted you?"',
      lesson:
        'That link is actually a password-reset token for YOUR account. Never share SMS codes, recovery links, or QR login screens with anyone—even friends.',
    },
    actionableSteps: [
      'Inspect the full domain name before logging in—watch for extra hyphens, misspelled words, or non-official endings like `.co` or `.info` instead of your `.edu` domain.',
      'Never click links inside unexpected security alerts; open a fresh browser tab and go directly to the official app or bookmarked portal.',
      'Treat every request to forward a 6-digit code, MFA prompt, or login screenshot as a takeover attempt.',
      'Verify urgent requests from friends by calling them or messaging on a separate confirmed channel.',
    ],
    mistakesToAvoid: [
      'Trusting a link simply because it starts with `https://`—phishing sites also use free SSL certificates.',
      'Approving unexpected MFA push notifications when you are not actively signing in.',
    ],
    keyTakeaway:
      'Urgency plus a login link or verification code request is almost always a trap—always navigate to official apps directly.',
  },
  {
    id: 'ps-campus-job-giveaway-scams',
    title: 'Recognizing Fake Campus Jobs, Grants & Giveaway DMs',
    category: 'Phishing and Scam Awareness',
    readTime: '4 min read',
    shortDescription:
      'Identify check-cashing internship scams, fake brand ambassador offers, and "pay shipping for your prize" traps.',
    overview:
      'College students are prime targets for financial scams disguised as flexible remote jobs, research assistantships, emergency student grants, or campus club giveaways. Knowing the standard playbook makes them easy to spot.',
    whyItMatters: [
      'Fake-check scams exploit bank clearing rules: deposited funds temporarily appear available, then bounce days later after you have already wired money to a "vendor."',
      'Fake giveaway DMs harvest card numbers under the guise of a "$4.99 courier fee" or ask you to log into a phishing page to claim a prize.',
      'Scammers often hijack real student `.edu` email addresses to send fraudulent job offers that pass initial campus filters.',
    ],
    realWorldScenario: {
      situation:
        'An email sent to your student inbox offers $350/week as a remote "faculty assistant." After a brief text-only interview, they email a photo of a check to deposit and instruct you to buy gift cards or Zelle a supplier for office equipment.',
      lesson:
        'Legitimate university employers never conduct hiring solely by text, never email check images for remote equipment purchases, and never ask you to send funds back.',
    },
    actionableSteps: [
      'Verify campus jobs through your university’s official career portal or by emailing the listed department directly.',
      'Refuse any job or prize offer that asks you to pay an upfront fee, share bank login credentials, or forward part of a check.',
      'Be skeptical of brand ambassador DMs from newly created accounts with disabled comments or generic templates.',
      'Report suspicious `.edu` job emails to your university IT security team so they can lock compromised sender accounts.',
    ],
    mistakesToAvoid: [
      'Spending or transferring funds from a newly deposited check before your bank confirms final settlement (which can take weeks).',
      'Sharing your SSN, student ID photo, or bank routing numbers over unverified forms.',
    ],
    keyTakeaway:
      'If a job, grant, or giveaway requires you to pay first, deposit a check, or forward money, it is a scam—stop all contact immediately.',
  },
  {
    id: 'rs-intentional-use-algorithms',
    title: 'Algorithm Awareness & Intentional Social Media Habits',
    category: 'Responsible Social Media Usage',
    readTime: '4 min read',
    shortDescription:
      'Understand how recommendation feeds amplify outrage and comparison, and design healthier daily boundaries.',
    overview:
      'Social media feeds are optimized to maximize watch time, not your focus, sleep, or peace of mind. Understanding how engagement algorithms work helps you use platforms intentionally rather than getting pulled into endless doomscrolling.',
    whyItMatters: [
      'Outrage, extreme opinions, and idealized lifestyle reels hold attention longer, so feeds disproportionately surface them.',
      'Late-night scrolling disrupts sleep schedules and increases anxiety during high-stress academic weeks.',
      'Passive comparison on curated feeds skews expectations about peers’ grades, social lives, and career progress.',
    ],
    realWorldScenario: {
      situation:
        'You open a short-video app for a 5-minute study break, pause on two stressful career-comparison videos, and suddenly your entire feed is filled with hustle-culture anxiety for the next week.',
      lesson:
        'Feeds react instantly to watch time and replays. Deliberately curating what you engage with—and setting app timers—reclaims your feed and time.',
    },
    actionableSteps: [
      'Use "Not Interested" or "Reset Suggested Content" tools whenever your feed shifts toward anxiety-inducing or toxic content.',
      'Move distracting social apps off your home screen and enable built-in screen-time limits during study hours and before bed.',
      'Follow accounts that teach skills, share grounded campus communities, or genuinely inspire you—mute or unfollow accounts that drain your energy.',
      'Keep your phone charging outside reach while studying so checking notifications requires a conscious choice.',
    ],
    mistakesToAvoid: [
      'Leaving endless autoplay enabled while studying or winding down for sleep.',
      'Hate-watching or arguing with rage-bait posts, which tells the algorithm to show you even more of them.',
    ],
    keyTakeaway:
      'You train your feed with every pause and tap—use intentional curation and boundaries so social media serves your goals.',
  },
  {
    id: 'rs-oversharing-boundaries',
    title: 'Healthy Posting Boundaries Around Stress, Travel & Academics',
    category: 'Responsible Social Media Usage',
    readTime: '3 min read',
    shortDescription:
      'Balance authentic self-expression with smart boundaries around academic work, travel plans, and personal struggles.',
    overview:
      'Being authentic online does not mean sharing everything in real time with everyone. Knowing what belongs on public feeds versus private conversations protects your physical safety, academic integrity, and future opportunities.',
    whyItMatters: [
      'Announcing exact spring-break travel dates publicly signals when dorms or off-campus apartments are empty.',
      'Posting photos of exam papers, lab work, or homework solutions can accidentally trigger academic integrity violations.',
      'Venting about professors, roommates, or internship supervisors on public accounts often screenshots back to the people involved.',
    ],
    realWorldScenario: {
      situation:
        'A student posts a frustrated rant about a summer internship manager on a semi-public account, assuming only college friends follow it. A mutual connection forwards a screenshot to the company.',
      lesson:
        'Assume anything posted outside a trusted one-on-one conversation can be screenshotted and viewed out of context.',
    },
    actionableSteps: [
      'Share travel recaps after returning home rather than broadcasting real-time itineraries to wide audiences.',
      'Never upload graded assignments, exam prompts, or proprietary internship materials to public feeds or study-upload sites.',
      'Take sensitive personal conflicts offline or to trusted friends and counselors rather than airing them on stories or threads.',
      'Use separate close-friends lists thoughtfully, remembering that screenshots are still possible.',
    ],
    mistakesToAvoid: [
      'Assuming a "finsta" or private secondary account makes you completely anonymous if your photos or mutuals are linked.',
      'Posting while angry or exhausted without waiting 15 minutes first.',
    ],
    keyTakeaway:
      'Thoughtful boundaries let you stay authentic online without exposing your safety, grades, or career relationships.',
  },
  {
    id: 'df-audit-cleanup',
    title: 'Auditing & Cleaning Up Your Public Digital Footprint',
    category: 'Digital Footprint',
    readTime: '4 min read',
    shortDescription:
      'Discover what recruiters, admissions teams, and strangers see when they search your name—and clean up old traces.',
    overview:
      'Your digital footprint includes every public post, old username, forum comment, tagged photo, and third-party account tied to your name or email. Auditing it before internship and job applications ensures your online presence reflects who you are today.',
    whyItMatters: [
      'Recruiters, scholarship committees, and club leaders routinely search candidates’ names before interviews.',
      'Forgotten accounts from middle or high school often sit on breached databases or display outdated personal information.',
      'Linking one consistent handle across every platform makes it easy for strangers to trace all your activity back to one identity.',
    ],
    realWorldScenario: {
      situation:
        'While applying for summer internships, a junior searches their full name and discovers an old public YouTube channel, tagged high-school posts, and a data-broker listing showing their home address.',
      lesson:
        'A 30-minute self-audit once a semester surfaces forgotten public profiles so you can archive, delete, or tighten them before recruiters look.',
    },
    actionableSteps: [
      'Search your full name, nicknames, and primary handles in a private/incognito browser window to see what is publicly indexed.',
      'Archive or delete outdated posts, embarrassing comments, and unused social accounts from earlier school years.',
      'Use different usernames across unrelated forums, gaming accounts, and professional profiles so activity is not trivially cross-linked.',
      'Request removal from major people-search/data-broker sites if your home address or phone number appears publicly.',
    ],
    mistakesToAvoid: [
      'Assuming deleting an app from your phone deletes your account or public posts.',
      'Forgetting to check Google Images results and old tagged photos on other people’s profiles.',
    ],
    keyTakeaway:
      'Running a periodic incognito self-search puts you in control of your public narrative long before career fairs or interviews.',
  },
  {
    id: 'df-professional-presence',
    title: 'Building a Positive, Intentional Online Presence for Career Growth',
    category: 'Digital Footprint',
    readTime: '4 min read',
    shortDescription:
      'Turn your digital footprint into an asset with clear project portfolios, thoughtful LinkedIn activity, and clean separation of spaces.',
    overview:
      'Digital footprint hygiene is not just about hiding old posts—it is also about intentionally building credible, positive work that speaks for your skills. A balanced online presence separates personal life from professional visibility.',
    whyItMatters: [
      'When you publish thoughtful class projects, portfolio write-ups, or club leadership highlights, those positive results rank above random mentions when someone searches your name.',
      'Clear separation between personal social accounts and professional networks keeps your personal boundaries intact while remaining discoverable to employers.',
      'Consistent, respectful communication in public technical or academic communities builds lasting credibility.',
    ],
    realWorldScenario: {
      situation:
        'Two students with similar GPAs apply for the same internship. One has a clean LinkedIn profile and two concise project write-ups linked on GitHub; the other has only uncurated public social profiles.',
      lesson:
        'Creating a few intentional, high-signal public artifacts shapes what employers find first when they look you up.',
    },
    actionableSteps: [
      'Keep professional profiles (LinkedIn, GitHub, personal portfolio) public and polished while locking personal social feeds to trusted connections.',
      'Document 2–3 meaningful class projects, hackathons, or research summaries with clear explanations of your role and what you learned.',
      'Use a consistent, professional headshot and concise bio across career-facing platforms.',
      'Engage constructively on peers’ and mentors’ professional posts with genuine questions or thoughtful takeaways.',
    ],
    mistakesToAvoid: [
      'Using the same public handle and email for casual anonymous forums and professional networking.',
      'Leaving stale or broken portfolio links on your resume and LinkedIn header.',
    ],
    keyTakeaway:
      'Protect your personal privacy on social apps while intentionally building a clear, authentic showcase of your best work.',
  },
];
