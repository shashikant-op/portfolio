export const DEFAULT_CATEGORIES = [
  "AI & Prompts",
  "MERN & Full-Stack",
  "Web Security",
  "DevOps",
  "Essays",
];

// Clean editorial gradient cover presets matching the portfolio's dark theme.
// Using inline SVG data URIs ensures covers render sharply offline and online.
const makeCoverSvg = ({ bg1, bg2, accent, label, title, subtitle }) => {
  const safeTitle = String(title || "").replace(/[<>&"']/g, "");
  const safeLabel = String(label || "").replace(/[<>&"']/g, "");
  const safeSub = String(subtitle || "").replace(/[<>&"']/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        <radialGradient id="glow" cx="72%" cy="32%" r="60%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="800" height="560" fill="url(#bg)"/>
      <rect width="800" height="560" fill="url(#glow)"/>
      <rect width="800" height="560" fill="url(#grid)"/>
      <circle cx="620" cy="240" r="145" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1.5"/>
      <circle cx="620" cy="240" r="105" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
      <circle cx="620" cy="240" r="65" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="4 6"/>
      <path d="M520 240 L720 240 M620 140 L620 340" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
      <text x="58" y="88" fill="${accent}" font-family="Montserrat, sans-serif" font-size="18" font-weight="700" letter-spacing="4">${safeLabel}</text>
      <text x="58" y="395" fill="#ffffff" font-family="Oswald, sans-serif" font-size="52" font-weight="500" letter-spacing="1">${safeTitle}</text>
      <text x="58" y="445" fill="rgba(255,255,255,0.72)" font-family="Montserrat, sans-serif" font-size="22" font-weight="400">${safeSub}</text>
      <line x1="58" y1="482" x2="210" y2="482" stroke="${accent}" stroke-width="2.5"/>
      <text x="58" y="514" fill="rgba(255,255,255,0.5)" font-family="Montserrat, sans-serif" font-size="15" letter-spacing="2">SHASHI / LETTERS</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const COVER_PRESETS = [
  {
    id: "obsidian-blue",
    name: "Obsidian Blue",
    url: makeCoverSvg({
      bg1: "#05070d",
      bg2: "#0f172a",
      accent: "#60a5fa",
      label: "SYSTEMS & CODE",
      title: "BUILD TO LAST",
      subtitle: "Architecture notes for modern builders",
    }),
  },
  {
    id: "violet-pulse",
    name: "Violet Pulse",
    url: makeCoverSvg({
      bg1: "#090512",
      bg2: "#1e1233",
      accent: "#a855f7",
      label: "AI & PROMPTS",
      title: "THINK IN SYSTEMS",
      subtitle: "Leverage, taste & high-output workflows",
    }),
  },
  {
    id: "emerald-grid",
    name: "Emerald Grid",
    url: makeCoverSvg({
      bg1: "#040d0a",
      bg2: "#0c221b",
      accent: "#10b981",
      label: "WEB SECURITY",
      title: "DEFEND BY DESIGN",
      subtitle: "Practical hardening for web products",
    }),
  },
  {
    id: "crimson-rose",
    name: "Pink Horizon",
    url: makeCoverSvg({
      bg1: "#0e050b",
      bg2: "#241021",
      accent: "#ec4899",
      label: "ESSAYS",
      title: "CRAFT & CLARITY",
      subtitle: "Honest lessons from shipping real software",
    }),
  },
  {
    id: "amber-ops",
    name: "Amber Ops",
    url: makeCoverSvg({
      bg1: "#0d0904",
      bg2: "#21170a",
      accent: "#f59e0b",
      label: "DEVOPS",
      title: "ZERO TO SCALE",
      subtitle: "Pipelines, containers & resilient deploys",
    }),
  },
];

export const INITIAL_LETTERS = [
  {
    id: "letter-1",
    slug: "purpose-and-craft-building-your-life-work-in-code",
    title: "Purpose & Craft — A Guide To Building Your Life's Work In Code",
    subtitle: "The full playbook for shipping meaningful software, for free.",
    excerpt:
      "Most developers spend years collecting frameworks without building anything that compounds. Here is the exact mental model I use to turn curiosity into shipped products, sharper taste, and long-term leverage.",
    category: "Essays",
    author: "Shashikant Sharma",
    date: "2026-12-23",
    readTime: "8 min read",
    coverImage: makeCoverSvg({
      bg1: "#070b14",
      bg2: "#16203a",
      accent: "#60a5fa",
      label: "FEATURED LETTER",
      title: "PURPOSE & CRAFT",
      subtitle: "Essays Volume 1 · Shashikant Sharma",
    }),
    isFeatured: true,
    isPopular: true,
    status: "published",
    likes: 184,
    views: 3420,
    comments: [
      {
        id: "c-101",
        author: "Aarav Mehta",
        date: "2026-12-25",
        text: "The part about shipping one imperfect project every month hit hard. Bookmarking this to re-read before 2027 kicks off.",
      },
      {
        id: "c-102",
        author: "Riya Verma",
        date: "2026-12-28",
        text: "Cleanest take on building taste alongside engineering skill. Excited for Volume 2!",
      },
    ],
    content: `## Stop collecting tools. Start compounding proof.

Every developer eventually hits the same quiet plateau. You can follow tutorials without pausing. You can spin up a MERN backend before your coffee cools. You know how to deploy to Render, Vercel, and Docker.

Yet when you open a blank editor on a Sunday evening, something feels missing. You are not sure what is worth spending the next six months building.

> "Your portfolio is not a museum of certificates. It is a living record of the problems you refused to ignore."

### 1. Pick problems that annoy you personally

The fastest way to escape tutorial hell is to build software for an audience of one: yourself. When I started designing **Smart FileHub** and **CampusWhisper**, I was not chasing trends — I was solving friction I actually felt as a builder and student.

- You already understand the edge cases.
- You immediately feel when the UX is clumsy.
- You keep polishing long after a tutorial would have ended.

### 2. Design your week around deep creation

Consumption feels productive because it is smooth. Creation feels awkward because every decision exposes a gap in your thinking. Protect the first two hours of your day strictly for output — writing code, sketching architecture, or drafting one clear letter about what you learned.

### 3. Write as you build

Writing forces fuzzy ideas to survive contact with plain language. Whenever you debug a tricky auth flow, secure an Express API, or tune a React animation, document the exact turning point.

\`\`\`js
const compound = (skills, shippedProjects, writing) => {
  return (skills * shippedProjects) + (writing * 10);
};
\`\`\`

### 4. Ship small, sharpen taste relentlessly

Taste is simply the gap between what you notice is great and what you can currently produce. Close that gap by shipping small releases, studying great interfaces, and revisiting your own work with ruthless honesty.

---

If you want to build something people remember, start smaller than your ego wants, finish cleaner than you think necessary, and keep writing about the journey.`,
  },
  {
    id: "letter-2",
    slug: "how-to-think-clearly-with-ai-prompts",
    title: "How to architect better prompts without sounding robotic",
    subtitle: "Treat models like senior collaborators, not vending machines.",
    excerpt:
      "If your AI outputs feel generic, your context is probably vague. Here is the four-part prompt framework I rely on for debugging, system design, and technical writing.",
    category: "AI & Prompts",
    author: "Shashikant Sharma",
    date: "2026-12-10",
    readTime: "6 min read",
    coverImage: makeCoverSvg({
      bg1: "#090514",
      bg2: "#1f1238",
      accent: "#a855f7",
      label: "AI & PROMPTS",
      title: "SHARP PROMPTS",
      subtitle: "Context, constraints & clear output",
    }),
    isFeatured: false,
    isPopular: true,
    status: "published",
    likes: 142,
    views: 2890,
    comments: [
      {
        id: "c-201",
        author: "Kabir Singh",
        date: "2026-12-14",
        text: "Adding negative constraints ('do not refactor X') completely changed my coding sessions.",
      },
    ],
    content: `## Generic inputs create generic code

Most engineers paste a stack trace and ask *"fix this"*. The model guesses, patches a symptom, and quietly breaks two neighboring files.

The real skill is **context framing**.

### The 4-Part Builder Prompt

1. **Role & Stack**: Specify exact framework versions and constraints.
2. **Symptom & Evidence**: Share what happened vs. what you expected.
3. **Boundaries**: Name what must *not* change.
4. **Output Format**: Ask for minimal diffs, root cause first, then verification steps.

> "Clarity in your prompt is proof of clarity in your own mental model."

### Example template

\`\`\`text
Stack: React 18, Vite, Tailwind CSS v4, Express, MongoDB
Goal: Add rate limiting to /api/auth/login without breaking existing JWT middleware.
Constraints: Keep response JSON schema identical. No Redis dependency yet.
Return: (1) root design choice, (2) exact code diff, (3) 2 curl tests to verify.
\`\`\`

When you communicate like a calm staff engineer, the output jumps two tiers overnight.`,
  },
  {
    id: "letter-3",
    slug: "if-you-have-multiple-interests-do-not-waste-them",
    title: "If you have multiple interests, do not waste them",
    subtitle: "Combining MERN, Security, AI & Design is your unfair edge.",
    excerpt:
      "You do not have to pick one tiny box forever. The most interesting developers live at the intersection of engineering, security, storytelling, and visual craft.",
    category: "Essays",
    author: "Shashikant Sharma",
    date: "2026-11-28",
    readTime: "5 min read",
    coverImage: makeCoverSvg({
      bg1: "#0e050b",
      bg2: "#261022",
      accent: "#ec4899",
      label: "ESSAYS",
      title: "POLYPATH EDGE",
      subtitle: "Turn curiosity into a category of one",
    }),
    isFeatured: false,
    isPopular: true,
    status: "published",
    likes: 129,
    views: 2410,
    comments: [],
    content: `## Specialization is great for machines. Synthesis is great for founders.

Being told to "just focus on one thing" makes sense when you are memorizing syntax. Once you can ship, your combination of curiosities becomes your moat.

- A **MERN developer** is easy to replace.
- A **MERN developer who thinks like a security engineer** is rare.
- A **MERN + Security + AI builder who designs clean UI and writes clearly** creates their own category.

### How to avoid scattering your energy

Run your interests in **seasons**, not all at once in the same afternoon. Spend 6 weeks obsessed with WebRTC and real-time systems, then fold that knowledge into a real product before jumping to the next curiosity.`,
  },
  {
    id: "letter-4",
    slug: "hardening-mern-apps-before-your-first-1000-users",
    title: "Hardening MERN Apps Before Your First 1,000 Users",
    subtitle: "A practical web security checklist you can ship this weekend.",
    excerpt:
      "Authentication bugs, exposed env secrets, and missing rate limits sink side projects fast. Walk through the exact security layer I add to every Express + MongoDB app.",
    category: "Web Security",
    author: "Shashikant Sharma",
    date: "2026-11-15",
    readTime: "7 min read",
    coverImage: makeCoverSvg({
      bg1: "#040d0a",
      bg2: "#0d261d",
      accent: "#10b981",
      label: "WEB SECURITY",
      title: "HARDEN EXPRESS",
      subtitle: "Auth, headers, validation & rate limits",
    }),
    isFeatured: false,
    isPopular: true,
    status: "published",
    likes: 118,
    views: 2150,
    comments: [
      {
        id: "c-401",
        author: "Dev Patel",
        date: "2026-11-19",
        text: "So many tutorials forget httpOnly cookies and strict CORS origins. Great checklist!",
      },
    ],
    content: `## Security is not an enterprise DLC

You do not need a SOC 2 audit on day one. You *do* need disciplined defaults so one bored script kiddie cannot ruin a weekend launch.

### The Weekend Hardening Checklist

1. **Validate every request body** with Zod or Joi before touching Mongoose.
2. **Never store sensitive JWTs in localStorage** for production auth — prefer ` + "`HttpOnly; Secure; SameSite=Lax`" + ` cookies.
3. **Add Helmet + strict CORS** with explicit allowed origins.
4. **Rate limit login, OTP, and upload endpoints**.
5. **Sanitize Mongo query objects** so ` + "`$ne`" + ` or ` + "`$gt`" + ` payloads cannot sneak past login checks.

\`\`\`js
app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGIN, credentials: true }));
app.use("/api/auth", authRateLimiter);
\`\`\`

### Test like an attacker

Before sharing your link publicly, spend 30 minutes trying to break your own API with weird payloads, expired tokens, and oversized file uploads. You will catch 80% of real bugs immediately.`,
  },
  {
    id: "letter-5",
    slug: "scaling-react-and-node-without-overengineering",
    title: "The Art of Scaling MERN Without Over-Engineering",
    subtitle: "Why simple architecture beats premature microservices every time.",
    excerpt:
      "You probably do not need Kubernetes for 500 daily users. Learn where bottlenecks actually happen in React + Node apps and how to optimize the 20% that matters.",
    category: "MERN & Full-Stack",
    author: "Shashikant Sharma",
    date: "2026-10-29",
    readTime: "6 min read",
    coverImage: makeCoverSvg({
      bg1: "#060913",
      bg2: "#111b36",
      accent: "#38bdf8",
      label: "MERN & FULL-STACK",
      title: "CLEAN SCALE",
      subtitle: "Indexes, caching & lean React bundles",
    }),
    isFeatured: false,
    isPopular: false,
    status: "published",
    likes: 94,
    views: 1740,
    comments: [],
    content: `## Boring architecture wins quietly

It is tempting to draw six microservices on a whiteboard. Resist the urge until traffic forces your hand.

### Fix these three things first

- **Database Indexes**: One missing MongoDB index turns a 12ms lookup into a 2-second scan.
- **Image & Bundle Size**: Lazy-load heavy sections, serve compressed WebP covers, and inspect your Vite bundle.
- **Pagination Everywhere**: Never return an unbounded array from an API endpoint.

> "Make it work, make it clean, measure where it hurts, then scale only that piece."`,
  },
  {
    id: "letter-6",
    slug: "zero-downtime-deploys-for-solo-developers",
    title: "Zero-Downtime Deploys For Solo Developers",
    subtitle: "Simple CI/CD habits that make shipping feel effortless.",
    excerpt:
      "Shipping on Friday should not be terrifying. Here is the minimal GitHub Actions, Docker, and health-check workflow that keeps my side projects calm and predictable.",
    category: "DevOps",
    author: "Shashikant Sharma",
    date: "2026-10-12",
    readTime: "5 min read",
    coverImage: makeCoverSvg({
      bg1: "#0d0904",
      bg2: "#241909",
      accent: "#f59e0b",
      label: "DEVOPS",
      title: "CALM DEPLOYS",
      subtitle: "CI/CD, health checks & rollbacks",
    }),
    isFeatured: false,
    isPopular: false,
    status: "published",
    likes: 76,
    views: 1380,
    comments: [],
    content: `## Automate the boring path to production

Every manual deploy step is a future typo waiting to happen.

### The Solo DevOps Stack

1. **Pre-merge checks**: Lint + build run automatically on every push.
2. **Immutable Docker images**: What passes locally matches production.
3. **Health endpoint**: Expose ` + "`/health`" + ` so load balancers never route traffic to a half-booted container.
4. **One-click rollback**: Keep the previous build tag warm for 24 hours.

Once deploying takes less tension than pushing a commit, you naturally ship twice as often.`,
  },
  {
    id: "letter-7",
    slug: "designing-dark-interfaces-that-feel-expensive",
    title: "How to build a personal brand as an introvert developer",
    subtitle: "Please don't get left behind while great builders share publicly.",
    excerpt:
      "You do not need to dance on camera or post loud hot takes. Calm, high-signal letters about what you actually build will quietly attract the right opportunities.",
    category: "Essays",
    author: "Shashikant Sharma",
    date: "2026-09-24",
    readTime: "6 min read",
    coverImage: makeCoverSvg({
      bg1: "#08080e",
      bg2: "#171726",
      accent: "#818cf8",
      label: "PERSONAL BRAND",
      title: "QUIET SIGNAL",
      subtitle: "Build in public without the noise",
    }),
    isFeatured: false,
    isPopular: false,
    status: "published",
    likes: 158,
    views: 2630,
    comments: [
      {
        id: "c-701",
        author: "Neha Kulkarni",
        date: "2026-09-29",
        text: "This made me finally start writing dev logs instead of overthinking LinkedIn posts.",
      },
    ],
    content: `## Proof beats volume

Introverted engineers assume personal branding requires acting like an influencer. It does not.

Your advantage is **depth**. Write once a week about a real technical decision, a failure you fixed, or a visual craft lesson. Over 52 weeks, you create an unmistakable body of work that speaks for you even while you sleep.

- Share the *why* behind your architecture.
- Show clean screenshots and short demos.
- Keep your tone human, grounded, and useful.`,
  },
  {
    id: "letter-8",
    slug: "building-realtime-rooms-with-socketio-and-webrtc",
    title: "Lessons from Building Anonymous Real-Time Rooms",
    subtitle: "Architecture notes from CampusWhisper, Socket.IO & WebRTC.",
    excerpt:
      "Real-time apps expose every timing bug you did not know you had. Here are the presence, expiry, and reconnection patterns that kept chat rooms snappy.",
    category: "MERN & Full-Stack",
    author: "Shashikant Sharma",
    date: "2026-09-05",
    readTime: "7 min read",
    coverImage: makeCoverSvg({
      bg1: "#050c12",
      bg2: "#0f2233",
      accent: "#00d372",
      label: "REAL-TIME SYSTEMS",
      title: "LIVE ROOMS",
      subtitle: "Socket.IO, WebRTC & ephemeral state",
    }),
    isFeatured: false,
    isPopular: false,
    status: "published",
    likes: 88,
    views: 1590,
    comments: [],
    content: `## Real-time changes how you think about state

In a normal CRUD app, the database is the quiet center of the world. In a real-time room with expiring codes, **presence is fleeting** and disconnects happen constantly.

### Patterns that saved us

1. **Idempotent message IDs** so reconnect retries never duplicate messages.
2. **Server-enforced room expiry** using TTL indexes in MongoDB.
3. **Graceful ICE fallback** notes for WebRTC peers on strict campus Wi-Fi.

Building real-time systems will sharpen your backend instincts faster than ten standard dashboard apps.`,
  },
];

export const INITIAL_SUBSCRIBERS = [
  { id: "sub-1", email: "aarav.dev@example.com", joinedAt: "2026-11-12" },
  { id: "sub-2", email: "riya.codes@example.com", joinedAt: "2026-12-03" },
  { id: "sub-3", email: "kabir.builds@example.com", joinedAt: "2026-12-19" },
];

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function estimateReadTime(content) {
  const words = String(content || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return String(dateStr).toUpperCase();
  return d
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
}
