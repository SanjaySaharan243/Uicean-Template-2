export type MemberId = 'maya' | 'liam' | 'claire' | 'devon' | 'sora';

export interface TeamMember {
  id: MemberId;
  name: string;
  role: string;
  initials: string;
  bg: string;
  fg: string;
  capacityHours: number;
}

export interface TaskFile {
  id: string;
  name: string;
  type: 'Figma' | 'PDF' | 'Video' | 'Image' | 'Doc';
  size: string;
  updated: string;
  version: string;
}

export interface TaskComment {
  id: string;
  authorId: MemberId;
  text: string;
  time: string;
}

export interface TimelineTask {
  id: string;
  projectId: string;
  phase: 'Design' | 'Concepting' | 'Production';
  title: string;
  startDay: number; // 0 = W14, 7 = T21 (today), 19 = S3
  duration: number;
  assignees: MemberId[];
  completed: boolean;
  priority: 'Standard' | 'High';
  note: string;
  files: TaskFile[];
  comments: TaskComment[];
}

export interface TimelineProject {
  id: string;
  name: string;
  client: string;
  milestoneLabel: string;
  milestoneDay: number;
  brief: string;
}

export const TEAM_MEMBERS: Record<MemberId, TeamMember> = {
  maya: {
    id: 'maya',
    name: 'Maya Patel',
    role: 'Creative Director',
    initials: 'MP',
    bg: '#151517',
    fg: '#EEFF7A',
    capacityHours: 32,
  },
  liam: {
    id: 'liam',
    name: 'Liam Carter',
    role: 'Lead Designer',
    initials: 'LC',
    bg: '#E8E9E4',
    fg: '#151517',
    capacityHours: 36,
  },
  claire: {
    id: 'claire',
    name: 'Claire Bennett',
    role: 'Brand Strategist',
    initials: 'CB',
    bg: '#F4FF9E',
    fg: '#151517',
    capacityHours: 24,
  },
  devon: {
    id: 'devon',
    name: 'Devon Brooks',
    role: 'Motion Designer',
    initials: 'DB',
    bg: '#DCE4DF',
    fg: '#1B2A22',
    capacityHours: 28,
  },
  sora: {
    id: 'sora',
    name: 'Sora Takahashi',
    role: 'Producer',
    initials: 'ST',
    bg: '#E5E2EE',
    fg: '#231D34',
    capacityHours: 30,
  },
};

export const TIMELINE_DAYS = [
  { index: 0, label: 'W 14', weekday: 'Wed', date: '14' },
  { index: 1, label: 'T 15', weekday: 'Thu', date: '15' },
  { index: 2, label: 'F 16', weekday: 'Fri', date: '16' },
  { index: 3, label: 'S 17', weekday: 'Sat', date: '17', weekend: true },
  { index: 4, label: 'S 18', weekday: 'Sun', date: '18', weekend: true },
  { index: 5, label: 'M 19', weekday: 'Mon', date: '19' },
  { index: 6, label: 'T 20', weekday: 'Tue', date: '20' },
  { index: 7, label: 'T 21', weekday: 'Wed', date: '21', today: true },
  { index: 8, label: 'W 22', weekday: 'Thu', date: '22' },
  { index: 9, label: 'T 23', weekday: 'Fri', date: '23' },
  { index: 10, label: 'F 24', weekday: 'Sat', date: '24', weekend: true },
  { index: 11, label: 'S 25', weekday: 'Sun', date: '25', weekend: true },
  { index: 12, label: 'S 26', weekday: 'Mon', date: '26' },
  { index: 13, label: 'M 27', weekday: 'Tue', date: '27' },
  { index: 14, label: 'T 28', weekday: 'Wed', date: '28' },
  { index: 15, label: 'W 29', weekday: 'Thu', date: '29' },
  { index: 16, label: 'T 30', weekday: 'Fri', date: '30' },
  { index: 17, label: 'F 31', weekday: 'Sat', date: '31', weekend: true },
  { index: 18, label: 'S 1', weekday: 'Sun', date: '1', weekend: true },
  { index: 19, label: 'S 2', weekday: 'Mon', date: '2' },
];

export const PROJECTS: TimelineProject[] = [
  {
    id: 'campaign',
    name: 'Campaign',
    client: 'Northfield Goods',
    milestoneLabel: 'V1 Due',
    milestoneDay: 9,
    brief:
      'Autumn retail campaign across paid social, flagship landing page, and OOH print boards. Align creative direction around warm natural light, calm motion, and crisp product framing.',
  },
  {
    id: 'launch',
    name: 'Web Launch',
    client: 'Koma Audio',
    milestoneLabel: 'Beta Freeze',
    milestoneDay: 11,
    brief:
      'Full marketing site redesign ahead of the Studio Monitor Series 2 announcement. Prioritize interactive spec comparison, sound clips, and clean pre-order flow.',
  },
  {
    id: 'rebrand',
    name: 'Identity System',
    client: 'Atelier M',
    milestoneLabel: 'Client Sign-off',
    milestoneDay: 13,
    brief:
      'Refresh wordmark geometry, packaging typography, and editorial guidelines for three European showroom openings in Q1.',
  },
];

export const INITIAL_TASKS: TimelineTask[] = [
  {
    id: 't1',
    projectId: 'campaign',
    phase: 'Design',
    title: 'Brainstorming',
    startDay: 2,
    duration: 4.5,
    assignees: ['maya', 'liam', 'claire'],
    completed: true,
    priority: 'Standard',
    note: 'Collected 28 reference frames emphasizing daylight shadow geometry and restrained editorial typography.',
    files: [
      { id: 'f1', name: 'Moodboard_Autumn_v2.fig', type: 'Figma', size: '18.4 MB', updated: '2h ago', version: 'v2' },
      { id: 'f2', name: 'Campaign_References.pdf', type: 'PDF', size: '9.2 MB', updated: 'Yesterday', version: 'v1' },
    ],
    comments: [
      { id: 'c1', authorId: 'claire', text: 'Direction B feels closest to Northfield’s autumn lookbook.', time: '10:24 AM' },
      { id: 'c2', authorId: 'maya', text: 'Agreed — let’s carry the monochrome pacing into Design Sprint.', time: '11:02 AM' },
    ],
  },
  {
    id: 't2',
    projectId: 'campaign',
    phase: 'Design',
    title: 'Design Sprint',
    startDay: 6,
    duration: 9.5,
    assignees: ['liam', 'devon'],
    completed: false,
    priority: 'High',
    note: 'Build hero layouts, modular landing page slices, and social ratio adaptations (4:5, 9:16, 16:9).',
    files: [
      { id: 'f3', name: 'Hero_System_Final.fig', type: 'Figma', size: '31.7 MB', updated: '14m ago', version: 'v4' },
      { id: 'f4', name: 'Type_Scale_Spec.pdf', type: 'PDF', size: '2.1 MB', updated: '4h ago', version: 'v2' },
      { id: 'f5', name: 'Product_Stills_Pack.zip', type: 'Image', size: '112 MB', updated: 'Yesterday', version: 'v3' },
    ],
    comments: [
      { id: 'c3', authorId: 'liam', text: 'Updated the grid spacing and exported V1 hero frames for review.', time: '9:15 AM' },
      { id: 'c4', authorId: 'sora', text: 'Client review call is confirmed for Friday afternoon.', time: '1:40 PM' },
    ],
  },
  {
    id: 't3',
    projectId: 'campaign',
    phase: 'Concepting',
    title: 'Copy Development',
    startDay: 0,
    duration: 6,
    assignees: ['claire'],
    completed: false,
    priority: 'Standard',
    note: 'Finalize punchy headlines for hero, print posters, and lifecycle email sequence.',
    files: [
      { id: 'f6', name: 'Headline_Matrix_v3.doc', type: 'Doc', size: '420 KB', updated: '3h ago', version: 'v3' },
    ],
    comments: [
      { id: 'c5', authorId: 'claire', text: 'Trimmed hero copy down to 6 words for stronger above-the-fold legibility.', time: 'Yesterday' },
    ],
  },
  {
    id: 't4',
    projectId: 'campaign',
    phase: 'Concepting',
    title: 'Boards',
    startDay: 7,
    duration: 3.5,
    assignees: ['sora', 'maya'],
    completed: false,
    priority: 'High',
    note: 'Lock storyboard timing for the 15-second launch cutdown and vertical social reels.',
    files: [
      { id: 'f7', name: 'Cutdown_Boards_15s.pdf', type: 'PDF', size: '14.6 MB', updated: '1h ago', version: 'v2' },
    ],
    comments: [
      { id: 'c6', authorId: 'devon', text: 'Transition at 0:07 works great with the acoustic swell.', time: '12:08 PM' },
    ],
  },
  {
    id: 't5',
    projectId: 'campaign',
    phase: 'Production',
    title: 'Motion Cutdowns',
    startDay: 11,
    duration: 6,
    assignees: ['devon', 'sora'],
    completed: false,
    priority: 'Standard',
    note: 'Export ProRes masters and compressed H.264 deliverables for paid placements.',
    files: [
      { id: 'f8', name: 'Launch_Teaser_v1.mp4', type: 'Video', size: '64.3 MB', updated: '5h ago', version: 'v1' },
    ],
    comments: [],
  },
  {
    id: 't6',
    projectId: 'launch',
    phase: 'Concepting',
    title: 'Information Architecture',
    startDay: 1,
    duration: 5,
    assignees: ['claire', 'maya'],
    completed: true,
    priority: 'Standard',
    note: 'Map core product pages, acoustic test lab embeds, and dealer locator flow.',
    files: [
      { id: 'f9', name: 'Sitemap_Koma_v2.fig', type: 'Figma', size: '4.8 MB', updated: '2d ago', version: 'v2' },
    ],
    comments: [
      { id: 'c7', authorId: 'maya', text: 'Streamlined pre-order down to two steps.', time: '2d ago' },
    ],
  },
  {
    id: 't7',
    projectId: 'launch',
    phase: 'Design',
    title: 'Interactive Spec Views',
    startDay: 5,
    duration: 8,
    assignees: ['liam', 'devon'],
    completed: false,
    priority: 'High',
    note: 'Craft responsive comparison drawer and animated frequency curve card.',
    files: [
      { id: 'f10', name: 'Spec_Lab_UI.fig', type: 'Figma', size: '24.1 MB', updated: '40m ago', version: 'v3' },
    ],
    comments: [
      { id: 'c8', authorId: 'liam', text: 'Mobile table collapse is ready for QA check.', time: '11:50 AM' },
    ],
  },
  {
    id: 't8',
    projectId: 'launch',
    phase: 'Production',
    title: 'QA & Performance Pass',
    startDay: 12,
    duration: 5.5,
    assignees: ['sora'],
    completed: false,
    priority: 'Standard',
    note: 'Audit image weights, keyboard focus rings, and Safari playback latency.',
    files: [],
    comments: [],
  },
  {
    id: 't9',
    projectId: 'rebrand',
    phase: 'Concepting',
    title: 'Brand Audit & Positioning',
    startDay: 1,
    duration: 4,
    assignees: ['claire'],
    completed: true,
    priority: 'Standard',
    note: 'Benchmark 12 European furniture ateliers and distill verbal voice pillars.',
    files: [
      { id: 'f11', name: 'AtelierM_Audit.pdf', type: 'PDF', size: '16.8 MB', updated: '3d ago', version: 'v1' },
    ],
    comments: [],
  },
  {
    id: 't10',
    projectId: 'rebrand',
    phase: 'Design',
    title: 'Wordmark & Packaging',
    startDay: 4,
    duration: 9,
    assignees: ['maya', 'liam'],
    completed: false,
    priority: 'High',
    note: 'Refine optical kerning, foil-stamp tolerances, and showroom signage grids.',
    files: [
      { id: 'f12', name: 'Identity_Lockups_v5.fig', type: 'Figma', size: '22.3 MB', updated: '25m ago', version: 'v5' },
    ],
    comments: [
      { id: 'c9', authorId: 'maya', text: 'Reduced box label density so the embossing breathes.', time: '10:12 AM' },
    ],
  },
  {
    id: 't11',
    projectId: 'rebrand',
    phase: 'Production',
    title: 'Print Vendor Handoff',
    startDay: 13,
    duration: 5,
    assignees: ['sora', 'liam'],
    completed: false,
    priority: 'Standard',
    note: 'Send Pantone drawdowns and dieline PDFs to Milan print partner.',
    files: [],
    comments: [],
  },
];

export const INITIAL_PROJECT_MESSAGES: Record<string, { id: string; authorId: MemberId; text: string; time: string; tag: string }[]> = {
  campaign: [
    {
      id: 'm1',
      authorId: 'maya',
      text: 'Pinned the refreshed autumn direction brief to the top of Design Sprint. Please add notes before 4 PM.',
      time: '9:18 AM',
      tag: 'Design Sprint',
    },
    {
      id: 'm2',
      authorId: 'devon',
      text: 'Uploaded the 15s cutdown boards — the pacing feels super calm and crisp against the V1 milestone.',
      time: '11:04 AM',
      tag: 'Boards',
    },
    {
      id: 'm3',
      authorId: 'claire',
      text: 'Northfield loved headline option 2. Moving Copy Development toward final sign-off tomorrow.',
      time: '1:27 PM',
      tag: 'Copy Development',
    },
  ],
  launch: [
    {
      id: 'm4',
      authorId: 'liam',
      text: 'Spec comparison card now handles mobile viewports cleanly without horizontal overflow.',
      time: '10:45 AM',
      tag: 'Interactive Spec Views',
    },
  ],
  rebrand: [
    {
      id: 'm5',
      authorId: 'sora',
      text: 'Milan print house confirmed foil samples ship Thursday morning.',
      time: '2:15 PM',
      tag: 'Print Vendor Handoff',
    },
  ],
};

export const PARTNER_BRANDS = [
  { name: 'NORTHFIELD', style: 'font-extrabold tracking-[0.16em] text-[15px]' },
  { name: 'Koma Studio', style: 'font-semibold tracking-tight text-[19px]' },
  { name: 'Atelier M', style: 'font-bold tracking-tight text-[19px] italic' },
  { name: 'BRIGHTLINE', style: 'font-bold tracking-[0.14em] text-[14px]' },
  { name: 'Paperwork', style: 'font-extrabold tracking-[-0.04em] text-[20px]' },
  { name: 'Verve & Co.', style: 'font-semibold tracking-tight text-[18px]' },
];

export interface ProblemScenario {
  id: string;
  tabLabel: string;
  headline: string;
  description: string;
  hoursLost: string;
  costDetail: string;
  chaosItems: { source: string; title: string; snippet: string; age: string }[];
  cadenceFix: string;
}

export const PROBLEM_SCENARIOS: ProblemScenario[] = [
  {
    id: 'feedback',
    tabLabel: 'Scattered Feedback',
    headline: 'Approvals vanish inside endless chat threads.',
    description:
      'One comment in Slack, two notes in email, a sticky note on Figma, and a last-minute voice memo. Nobody knows which version was actually approved.',
    hoursLost: '6.4 hrs / week',
    costDetail: 'spent reconstructing who approved what across disconnected apps',
    chaosItems: [
      { source: 'Chat #launch', title: '“Can we revert the headline back?”', snippet: 'Wait which deck are we looking at? The Tuesday link or the Drive one?', age: '2 days ago' },
      { source: 'Email · Re: Re: V3', title: 'FWD: Client notes from phone call', snippet: 'She liked the warm frame from last week but wants a tighter CTA...', age: '6 hours ago' },
      { source: 'Figma Comment', title: 'Unresolved thread (14 replies)', snippet: 'Marked resolved by someone — copy never actually changed.', age: '42 mins ago' },
    ],
    cadenceFix: 'Every comment lives directly inside the task bar on the day it matters, tied to the live file version.',
  },
  {
    id: 'deadlines',
    tabLabel: 'Invisible Deadlines',
    headline: 'Static task lists hide the real shape of time.',
    description:
      'Checklists tell you what exists, never when work collides. By the time a dependency slips, three teammates are already blocked on launch week.',
    hoursLost: '4.8 hrs / week',
    costDetail: 'lost in avoidable status check-ins and last-minute schedule triage',
    chaosItems: [
      { source: 'Checklist App', title: '42 open tasks with “Due Friday”', snippet: 'Zero visibility into which items take 30 minutes vs. 4 days.', age: 'Today' },
      { source: 'Calendar Invite', title: 'Emergency Timeline Sync (45m)', snippet: 'Seven people pausing deep work just to read dates out loud.', age: 'Yesterday' },
      { source: 'Spreadsheet Tracker', title: 'Outdated Q4 Gantt Sheet', snippet: 'Last edited 11 days ago. Color codes no longer match reality.', age: '11 days ago' },
    ],
    cadenceFix: 'One visual calendar puts every milestone, overlap, and sprint span right beside today’s vertical marker.',
  },
  {
    id: 'files',
    tabLabel: 'Lost Final Files',
    headline: 'Hunting for “final_v4_REAL.pdf” kills momentum.',
    description:
      'Creative teams spend more time verifying whether a folder holds the latest export than actually refining the craft.',
    hoursLost: '3.2 hrs / week',
    costDetail: 'wasted opening duplicate links and re-exporting missing assets',
    chaosItems: [
      { source: 'Shared Drive', title: 'Final_Assets_USE_THIS_ONE (1)', snippet: 'Contains 3 identical PDFs exported minutes apart with no notes.', age: '3 days ago' },
      { source: 'Direct Message', title: '“Do you have the vertical cutdown?”', snippet: 'Link expired last Tuesday. Waiting for producer to re-upload.', age: '1 hour ago' },
      { source: 'Email Attachment', title: 'Brand_Guidelines_Old.pdf (22 MB)', snippet: 'Accidently sent to external print vendor instead of current spec.', age: 'Yesterday' },
    ],
    cadenceFix: 'Drop files straight onto the phase and deliverable bar with automatic version history and instant preview.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  category: 'Design Studios' | 'Product Teams' | 'Agencies';
  outcome: string;
  platform: 'Product Hunt' | 'G2' | 'Capterra';
  rating: number;
  initials: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'r1',
    quote:
      'We used to juggle Notion briefs, Linear tickets, and three Slack channels per launch. Moving everything onto Cadence’s calendar cut our average revision cycle from 11 days down to 4.',
    name: 'Hannah Alvarez',
    role: 'Managing Director',
    company: 'Koma Studio',
    category: 'Design Studios',
    outcome: 'Cut revision cycles from 11 days to 4',
    platform: 'G2',
    rating: 5,
    initials: 'HA',
  },
  {
    id: 'r2',
    quote:
      'Our producers stopped running Monday status calls entirely. Clients open one shared timeline link, inspect the exact V1 due marker, and drop approvals right on the frame.',
    name: 'Marcus Reid',
    role: 'Head of Production',
    company: 'Northfield Goods',
    category: 'Agencies',
    outcome: 'Saved 9 hours per week per producer',
    platform: 'Product Hunt',
    rating: 5,
    initials: 'MR',
  },
  {
    id: 'r3',
    quote:
      'Traditional Gantt tools felt like accounting spreadsheets. Cadence feels like a calm drafting table — fast enough to shift an entire launch window during a live creative review.',
    name: 'Nadia Okafor',
    role: 'VP of Design',
    company: 'Brightline Health',
    category: 'Product Teams',
    outcome: '100% on-time launches across 6 quarters',
    platform: 'G2',
    rating: 5,
    initials: 'NO',
  },
  {
    id: 'r4',
    quote:
      'Having every file, storyboard, and comment anchored directly to the calendar day changed how our remote team hands off work across London, New York, and Tokyo.',
    name: 'Tomás Lindholm',
    role: 'Executive Creative Director',
    company: 'Atelier M',
    category: 'Design Studios',
    outcome: 'Zero missed client sign-offs in 2026',
    platform: 'Capterra',
    rating: 5,
    initials: 'TL',
  },
  {
    id: 'r5',
    quote:
      'We onboarded 18 freelancers in under ten minutes with zero training deck. If you know how to read a calendar, you already know how to run a project in Cadence.',
    name: 'Rachel Kim',
    role: 'Operations Lead',
    company: 'Paperwork Collective',
    category: 'Agencies',
    outcome: 'Onboarded 18 contractors in 10 mins',
    platform: 'G2',
    rating: 5,
    initials: 'RK',
  },
  {
    id: 'r6',
    quote:
      'Design and engineering finally share one timeline without drowning in Jira clutter. Every shipped release has its original brief and final assets attached forever.',
    name: 'Owen Gallagher',
    role: 'Product Manager',
    company: 'Verve & Co.',
    category: 'Product Teams',
    outcome: '42% fewer context-switching messages',
    platform: 'Product Hunt',
    rating: 5,
    initials: 'OG',
  },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For independent creatives and small sprints.',
    monthlyPrice: 0,
    annualPrice: 0,
    cta: 'Start Free',
    highlight: false,
    features: [
      'Up to 3 active project timelines',
      'Unlimited tasks, notes & comments',
      '5 GB direct file storage',
      'Read-only client share links',
      'Google & Figma embed previews',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    tagline: 'For growing teams shipping campaigns weekly.',
    monthlyPrice: 22,
    annualPrice: 18,
    cta: 'Start 14-Day Free Trial',
    highlight: true,
    features: [
      'Unlimited active project timelines',
      'Version history & approval locks',
      '250 GB direct file storage',
      'Branded client portals with feedback',
      'Team capacity & workload view',
      'Priority support within 4 hours',
    ],
  },
  {
    id: 'agency',
    name: 'Agency',
    tagline: 'For multi-client orgs needing governance.',
    monthlyPrice: 44,
    annualPrice: 36,
    cta: 'Start 14-Day Free Trial',
    highlight: false,
    features: [
      'Everything in Studio, plus unlimited guests',
      '2 TB file archive & custom domains',
      'SSO, SAML & granular permissions',
      'Cross-project resource forecasting',
      'Dedicated onboarding strategist',
    ],
  },
];

export const OBJECTION_CARDS = [
  {
    question: '“Will my team actually adopt another tool?”',
    answer:
      'Yes — because Cadence removes three tools instead of adding one. It reads like a simple calendar from minute one, so studios skip training decks and see full adoption within the first sprint.',
  },
  {
    question: '“Do clients need paid accounts to review work?”',
    answer:
      'Never. Generate a single view-only or comment-enabled share link for any project or milestone. Clients approve frames and read progress without creating a login.',
  },
  {
    question: '“What about all our existing Figma & Drive files?”',
    answer:
      'Keep working where you love. Paste any Figma, Drive, Loom, or Dropbox link directly onto a task bar to render crisp live previews right inside the timeline.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Can I import an existing project schedule or CSV?',
    a: 'Yes. Paste a list of phases and target dates or upload a CSV from Asana, Monday, Notion, or Google Sheets. Cadence automatically arranges tasks chronologically onto the calendar grid.',
  },
  {
    q: 'How does version approval work for creative files?',
    a: 'Every uploaded PDF, image, video, or linked Figma frame sits in a chronological version stack (v1, v2, v3). Reviewers leave pinned comments on the current version and mark it Approved to lock the deliverable.',
  },
  {
    q: 'Is Cadence free to try before switching our studio?',
    a: 'Our Starter plan is free forever for up to 3 active projects with no credit card required. Paid Studio and Agency plans include a full 14-day free trial with unlimited teammates.',
  },
  {
    q: 'Can we view projects by day, week, and month?',
    a: 'Absolutely. Switch seamlessly between compact multi-week overview for roadmap planning and crisp daily lanes during launch week. Dates drag-shift smoothly and cascade updates to attached comments.',
  },
  {
    q: 'How secure are client assets and unreleased launches?',
    a: 'All files and messages are encrypted in transit and at rest. Share links can be protected with passwords, expiration dates, or domain-restricted access on Studio and Agency plans.',
  },
];
