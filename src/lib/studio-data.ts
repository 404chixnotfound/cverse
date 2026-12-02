export const STAGES = [
  { id: "idea", label: "Idea" },
  { id: "prototype", label: "Prototype" },
  { id: "building", label: "Building" },
  { id: "beta", label: "Beta" },
  { id: "shipped", label: "Shipped" },
] as const;

export type Stage = (typeof STAGES)[number]["id"];
export type Plan = "starter" | "creator";

export type Person = {
  id: string;
  username: string;
  name: string;
  title: string;
  city: string;
  bio: string;
  skills: string[];
  available: boolean;
  plan: Plan;
};

export type RoleNeed = {
  id: string;
  title: string;
  detail: string;
  filled: boolean;
};

export type Milestone = {
  id: string;
  title: string;
  done: boolean;
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  category: string;
  stage: Stage;
  city: string;
  ownerId: string;
  tech: string[];
  roles: RoleNeed[];
  milestones: Milestone[];
  team: { personId: string; role: string }[];
  references: string[];
  featured: boolean;
  accepting: boolean;
  draft: boolean;
  savedBy: string[];
  freshness: number;
  updatedLabel: string;
  cover: number;
};

export type CollabStatus = "pending" | "accepted" | "declined" | "withdrawn";

export type CollabMessage = {
  id: string;
  authorId: string;
  body: string;
  at: string;
};

export type CollabRequest = {
  id: string;
  projectId: string;
  fromId: string;
  roleId: string;
  note: string;
  status: CollabStatus;
  at: string;
  messages: CollabMessage[];
};

export type NoteLink =
  | { kind: "request"; id: string }
  | { kind: "project"; id: string };

export type Note = {
  id: string;
  userId: string;
  title: string;
  body: string;
  link: NoteLink;
  at: string;
  read: boolean;
};

export const CATEGORIES = ["Tools", "Media", "Games", "Commerce", "Fashion", "Education"] as const;

export const PERSONAS = ["adaeze", "chinedu"] as const;

export const PEOPLE: Person[] = [
  {
    id: "adaeze",
    username: "adaeze",
    name: "Adaeze Okonkwo",
    title: "Product designer",
    city: "Lagos",
    bio: "Designs tools for people who make things by hand and then have to explain them on a screen. Previously at a fashion studio in Surulere.",
    skills: ["Product design", "Design systems", "Research"],
    available: true,
    plan: "creator",
  },
  {
    id: "chinedu",
    username: "chinedu",
    name: "Chinedu Adeyemi",
    title: "Full-stack engineer",
    city: "Abuja",
    bio: "Builds offline-first software for markets, clinics and desks where the network drops. Writes TypeScript, ships SQLite.",
    skills: ["TypeScript", "React", "SQLite"],
    available: true,
    plan: "creator",
  },
  {
    id: "zainab",
    username: "zainab",
    name: "Zainab Bello",
    title: "Motion designer",
    city: "Kano",
    bio: "Cuts picture and motion for short films and product films. Cares more about the note in the margin than the export preset.",
    skills: ["Editing", "Motion", "After Effects"],
    available: true,
    plan: "starter",
  },
  {
    id: "kwame",
    username: "kwame",
    name: "Kwame Mensah",
    title: "Game developer",
    city: "Accra",
    bio: "Makes small games with teachers. Currently a reading game in Igbo, built slowly and tested with children, not with a pitch deck.",
    skills: ["Unity", "Game design", "C#"],
    available: false,
    plan: "creator",
  },
  {
    id: "amara",
    username: "amara",
    name: "Amara Diallo",
    title: "Writer and editor",
    city: "Dakar",
    bio: "Essays, field notes and the odd script. Looking for engineers who will not bury the writing under a feed.",
    skills: ["Editing", "Essays", "Audio"],
    available: true,
    plan: "starter",
  },
  {
    id: "funke",
    username: "funke",
    name: "Funke Adebayo",
    title: "Illustrator",
    city: "Lagos",
    bio: "Draws for children's books and games. Likes a tight brief and a named credit.",
    skills: ["Illustration", "Character", "Print"],
    available: true,
    plan: "starter",
  },
  {
    id: "ifeanyi",
    username: "ifeanyi",
    name: "Ifeanyi Nwosu",
    title: "Mobile engineer",
    city: "Enugu",
    bio: "Ships language tools. Believes a product that only speaks English is unfinished.",
    skills: ["React Native", "Node.js", "i18n"],
    available: true,
    plan: "starter",
  },
  {
    id: "tunde",
    username: "tunde",
    name: "Tunde Bakare",
    title: "Studio operator",
    city: "Ibadan",
    bio: "Runs the unglamorous half of freelance studios: retainers, invoices, who is actually free next week.",
    skills: ["Operations", "Growth", "Finance"],
    available: true,
    plan: "starter",
  },
  {
    id: "seyi",
    username: "seyi",
    name: "Seyi Lawal",
    title: "Product engineer",
    city: "Lagos",
    bio: "Dispatch and logistics for pharmacies that still close the loop in a chat thread.",
    skills: ["Flutter", "Go", "Maps"],
    available: false,
    plan: "starter",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "marketday",
    name: "MarketDay",
    tagline: "A stock book for open-air markets that works before the network does.",
    summary:
      "Traders in Computer Village and Mile 12 still count stock in a notebook because the apps assume a signal. MarketDay is an offline ledger: what came in, what sold, what is owed. Sync is a courtesy, not a requirement.",
    category: "Commerce",
    stage: "building",
    city: "Lagos",
    ownerId: "chinedu",
    tech: ["TypeScript", "React", "SQLite"],
    roles: [
      {
        id: "md-design",
        title: "Product designer",
        detail: "Stall-side flows. Large type, few taps, readable in sun.",
        filled: false,
      },
      {
        id: "md-research",
        title: "Field researcher",
        detail: "Sit with traders for a week. Bring back the words they actually use.",
        filled: false,
      },
    ],
    milestones: [
      { id: "md-m1", title: "Stall interviews in Yaba", done: true },
      { id: "md-m2", title: "Offline sync that survives a killed app", done: false },
      { id: "md-m3", title: "Pilot with eight traders", done: false },
    ],
    team: [{ personId: "chinedu", role: "Engineering" }],
    references: ["Notes from Mile 12", "SQLite sync sketch"],
    featured: true,
    accepting: true,
    draft: false,
    savedBy: ["adaeze"],
    freshness: 90,
    updatedLabel: "Updated yesterday",
    cover: 0,
  },
  {
    id: "aso-draft",
    name: "Aso Draft",
    tagline: "A lookbook where the tailor, the illustrator and the founder mark the same cloth.",
    summary:
      "Collections fall apart in chat threads: a sketch here, a measurement in someone else's camera roll. Aso Draft is one brief per piece — fabric, silhouette, who is cutting, who is drawing — before anyone spends money on a bolt.",
    category: "Fashion",
    stage: "building",
    city: "Lagos",
    ownerId: "adaeze",
    tech: ["Figma", "React"],
    roles: [
      {
        id: "aso-fe",
        title: "Frontend engineer",
        detail: "The lookbook grid, comments, and a measurement sheet that prints cleanly.",
        filled: false,
      },
      {
        id: "aso-pattern",
        title: "Pattern maker",
        detail: "Turn approved sketches into a cutting note a tailor can trust.",
        filled: false,
      },
    ],
    milestones: [
      { id: "aso-m1", title: "Lookbook grid", done: true },
      { id: "aso-m2", title: "Measurement notes", done: false },
      { id: "aso-m3", title: "First capsule with two tailors", done: false },
    ],
    team: [{ personId: "adaeze", role: "Design" }],
    references: ["Capsule 01 board"],
    featured: true,
    accepting: true,
    draft: false,
    savedBy: ["chinedu"],
    freshness: 80,
    updatedLabel: "Updated 2 days ago",
    cover: 1,
  },
  {
    id: "kelechi",
    name: "Kelechi",
    tagline: "A reading game in Igbo, tested with children and their teachers.",
    summary:
      "Not a global launch. Three levels, one dialect handled carefully, and art that does not talk down. Teachers in Enugu and Accra are already in the notes.",
    category: "Games",
    stage: "prototype",
    city: "Accra",
    ownerId: "kwame",
    tech: ["Unity", "C#"],
    roles: [
      {
        id: "kel-sound",
        title: "Sound designer",
        detail: "Short cues. Nothing cute for its own sake. Voice is recorded, not synthesized.",
        filled: false,
      },
      {
        id: "kel-art",
        title: "Illustrator",
        detail: "Characters and objects for the first three levels.",
        filled: true,
      },
    ],
    milestones: [
      { id: "kel-m1", title: "Paper prototype with two classrooms", done: true },
      { id: "kel-m2", title: "Playable first level", done: false },
    ],
    team: [
      { personId: "kwame", role: "Game design" },
      { personId: "funke", role: "Illustration" },
    ],
    references: ["Level 1 script"],
    featured: true,
    accepting: true,
    draft: false,
    savedBy: ["chinedu"],
    freshness: 70,
    updatedLabel: "Updated 4 days ago",
    cover: 2,
  },
  {
    id: "nollywood-cut",
    name: "Nollywood Cut",
    tagline: "One timeline for the editor and the director, instead of six exports.",
    summary:
      "A rough-cut room. Comments sit on the picture, not in a separate chat that loses the timestamp. Built for short films first, series later.",
    category: "Media",
    stage: "prototype",
    city: "Kano",
    ownerId: "zainab",
    tech: ["React", "WebRTC"],
    roles: [
      {
        id: "nol-edit",
        title: "Picture editor",
        detail: "Help shape the review tools. You will use them on a real cut.",
        filled: false,
      },
    ],
    milestones: [
      { id: "nol-m1", title: "Comment pins on a still", done: true },
      { id: "nol-m2", title: "Playback that stays in sync", done: false },
    ],
    team: [{ personId: "zainab", role: "Motion" }],
    references: ["Sample scene, 4 min"],
    featured: false,
    accepting: true,
    draft: false,
    savedBy: [],
    freshness: 60,
    updatedLabel: "Updated last week",
    cover: 3,
  },
  {
    id: "pidginkit",
    name: "PidginKit",
    tagline: "Ship Pidgin, Igbo, Yoruba and Hausa in the same release.",
    summary:
      "A localization kit for product teams who are done pretending English is the whole market. Strings, review, and a glossary a linguist can argue with.",
    category: "Tools",
    stage: "beta",
    city: "Enugu",
    ownerId: "ifeanyi",
    tech: ["TypeScript", "Node.js"],
    roles: [
      {
        id: "pid-ling",
        title: "Linguist",
        detail: "Own one language. Review the glossary. Reject bad strings in public.",
        filled: false,
      },
    ],
    milestones: [
      { id: "pid-m1", title: "Glossary for Pidgin and Igbo", done: true },
      { id: "pid-m2", title: "Review queue", done: true },
      { id: "pid-m3", title: "Yoruba pass", done: false },
    ],
    team: [{ personId: "ifeanyi", role: "Engineering" }],
    references: ["Glossary v0.4"],
    featured: false,
    accepting: true,
    draft: false,
    savedBy: ["adaeze"],
    freshness: 55,
    updatedLabel: "Updated last week",
    cover: 4,
  },
  {
    id: "harmattan",
    name: "Harmattan",
    tagline: "Slow radio: field recordings and essays from along the coast.",
    summary:
      "An hour, not a feed. Essays by Amara, recordings from markets, ferries and rooms. Needs someone who can ship a quiet player on iOS.",
    category: "Media",
    stage: "building",
    city: "Dakar",
    ownerId: "amara",
    tech: ["React Native"],
    roles: [
      {
        id: "har-ios",
        title: "iOS engineer",
        detail: "A player, a download for the commute, and no account wall for the first episode.",
        filled: false,
      },
    ],
    milestones: [
      { id: "har-m1", title: "Three essays recorded", done: true },
      { id: "har-m2", title: "Player prototype", done: false },
    ],
    team: [{ personId: "amara", role: "Editorial" }],
    references: ["Episode 01 script"],
    featured: false,
    accepting: true,
    draft: false,
    savedBy: [],
    freshness: 40,
    updatedLabel: "Updated 2 weeks ago",
    cover: 5,
  },
  {
    id: "studio-ledger",
    name: "Studio Ledger",
    tagline: "Retainers and invoices for freelance studios, in naira, without a spreadsheet.",
    summary:
      "Who is on the retainer, what was delivered, what is still owed. A ledger, not a startup finance suite. The idea is clear. The build has not started.",
    category: "Tools",
    stage: "idea",
    city: "Ibadan",
    ownerId: "tunde",
    tech: ["Postgres"],
    roles: [
      {
        id: "led-be",
        title: "Backend engineer",
        detail: "Model retainers, invoices and partial payments. No payment processor inside the product.",
        filled: false,
      },
    ],
    milestones: [{ id: "led-m1", title: "Write the ledger rules with three studios", done: false }],
    team: [{ personId: "tunde", role: "Operations" }],
    references: ["Sample invoice"],
    featured: false,
    accepting: true,
    draft: false,
    savedBy: [],
    freshness: 30,
    updatedLabel: "Updated 3 weeks ago",
    cover: 1,
  },
  {
    id: "routenine",
    name: "Route Nine",
    tagline: "Dispatch for pharmacies that still close the loop on WhatsApp.",
    summary:
      "A rider, a prescription, a confirmation that it arrived. Route Nine replaces the group chat without pretending to be a super-app.",
    category: "Commerce",
    stage: "beta",
    city: "Lagos",
    ownerId: "seyi",
    tech: ["Flutter", "Go"],
    roles: [
      {
        id: "rn-ops",
        title: "Dispatch operator",
        detail: "Run the pilot desk for two weeks and tell us which screen is a lie.",
        filled: false,
      },
    ],
    milestones: [
      { id: "rn-m1", title: "Rider app beta", done: true },
      { id: "rn-m2", title: "Pharmacy desk", done: false },
    ],
    team: [{ personId: "seyi", role: "Product" }],
    references: ["Pilot map, Yaba"],
    featured: false,
    accepting: true,
    draft: false,
    savedBy: [],
    freshness: 48,
    updatedLabel: "Updated 8 days ago",
    cover: 0,
  },
  {
    id: "palette-index",
    name: "Palette Index",
    tagline: "A swatch library for tailors mixing aso-oke with digital print.",
    summary: "Still a draft. Adaeze is deciding whether it is its own brief or a chapter of Aso Draft.",
    category: "Fashion",
    stage: "idea",
    city: "Lagos",
    ownerId: "adaeze",
    tech: [],
    roles: [
      {
        id: "pal-research",
        title: "Textile researcher",
        detail: "Name the cloth correctly. Photograph it in daylight.",
        filled: false,
      },
    ],
    milestones: [],
    team: [{ personId: "adaeze", role: "Design" }],
    references: [],
    featured: false,
    accepting: false,
    draft: true,
    savedBy: [],
    freshness: 20,
    updatedLabel: "Draft",
    cover: 3,
  },
];

export const REQUESTS: CollabRequest[] = [
  {
    id: "req-chinedu-aso",
    projectId: "aso-draft",
    fromId: "chinedu",
    roleId: "aso-fe",
    note: "I shipped a lookbook for a small studio in Abuja last year — grid, comments, a print stylesheet. I can take the frontend seat without turning it into a dashboard.",
    status: "pending",
    at: "Yesterday",
    messages: [
      {
        id: "msg-1",
        authorId: "chinedu",
        body: "I shipped a lookbook for a small studio in Abuja last year — grid, comments, a print stylesheet. I can take the frontend seat without turning it into a dashboard.",
        at: "Yesterday",
      },
    ],
  },
  {
    id: "req-adaeze-md",
    projectId: "marketday",
    fromId: "adaeze",
    roleId: "md-design",
    note: "I spent two Saturdays in Yaba watching how traders rewrite a notebook when a line is wrong. I want the design seat, and I will test on a phone in the sun, not in Figma only.",
    status: "pending",
    at: "3 days ago",
    messages: [
      {
        id: "msg-2",
        authorId: "adaeze",
        body: "I spent two Saturdays in Yaba watching how traders rewrite a notebook when a line is wrong. I want the design seat, and I will test on a phone in the sun, not in Figma only.",
        at: "3 days ago",
      },
    ],
  },
];

export const NOTES: Note[] = [
  {
    id: "note-1",
    userId: "adaeze",
    title: "Request for Aso Draft",
    body: "Chinedu Adeyemi asked to join as frontend engineer.",
    link: { kind: "request", id: "req-chinedu-aso" },
    at: "Yesterday",
    read: false,
  },
  {
    id: "note-2",
    userId: "adaeze",
    title: "Aso Draft is on the board",
    body: "Your brief is featured for creators on the Creator plan.",
    link: { kind: "project", id: "aso-draft" },
    at: "4 days ago",
    read: true,
  },
  {
    id: "note-3",
    userId: "chinedu",
    title: "Request for MarketDay",
    body: "Adaeze Okonkwo asked to join as product designer.",
    link: { kind: "request", id: "req-adaeze-md" },
    at: "3 days ago",
    read: false,
  },
  {
    id: "note-4",
    userId: "chinedu",
    title: "MarketDay is open",
    body: "Two roles are still unfilled. Requests will land here.",
    link: { kind: "project", id: "marketday" },
    at: "Last week",
    read: true,
  },
];

export function stageLabel(stage: Stage) {
  return STAGES.find((item) => item.id === stage)?.label ?? stage;
}

export function openRoles(project: Project) {
  return project.roles.filter((role) => !role.filled);
}

export function personById(people: Person[], id: string | null | undefined) {
  if (!id) return null;
  return people.find((person) => person.id === id) ?? null;
}

export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
