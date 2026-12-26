export interface Shot {
  src: string;
  /** Intrinsic pixel size. The page renders at this ratio and never crops. */
  width: number;
  height: number;
  alt: string;
  frame: "browser" | "phone";
  /** Address shown in the browser frame. */
  address?: string;
}

export interface Figure {
  shots: Shot[];
  caption: string;
}

export interface Section {
  heading: string;
  body: string[];
  figure?: Figure;
}

export interface ProjectDetail {
  id: number;
  title: string;
  description: string;
  /** Cover image for the card on /work. */
  imageUrl: string;
  /** Empty when there is nothing public to visit. */
  link: string;
  linkLabel?: string;
  /** Background colour behind this project's screenshots. */
  tone: string;
  myRole: string[];
  stack?: string[];
  hero: Figure;
  story: Section[];
}

const wide = (
  src: string,
  width: number,
  height: number,
  alt: string,
  address?: string,
): Shot => ({
  src: `/projects/${src}`,
  width,
  height,
  alt,
  address,
  frame: "browser",
});

const phone = (
  src: string,
  width: number,
  height: number,
  alt: string,
): Shot => ({
  src: `/projects/${src}`,
  width,
  height,
  alt,
  frame: "phone",
});

export const projects: ProjectDetail[] = [
  {
    id: 1,
    title: "Never Forget",
    description:
      "Quick voice notes, transcribed and summarised, for people who find it hard to hold on to things.",
    imageUrl: "/projects/neverForget.png",
    link: "https://github.com/sooraj002/neverforget",
    linkLabel: "View on GitHub",
    tone: "#3b3360",
    myRole: [
      "Product planning",
      "System architecture",
      "Frontend development",
      "Backend development",
      "AI transcription & summary integration",
      "UI/UX design",
    ],
    stack: ["React Native", "Node.js", "OpenAI Whisper", "Google Gemini"],
    hero: {
      shots: [
        wide("never-forget/site.jpg", 1778, 1125, "Never Forget website introducing the app next to a phone mock-up", "never-forget-xi.vercel.app"),
      ],
      caption: "The open-source project site.",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "Thoughts, instructions and small moments slip away, and writing them down takes exactly the attention that is missing. That is a daily reality for many people living with dementia, ADHD or other memory difficulties.",
        ],
      },
      {
        heading: "The idea",
        body: [
          "Make capture a single tap. A short recording is uploaded in the background, transcribed with Whisper and summarised with Gemini, so it can be read back later without replaying any audio.",
          "The design favours large type, high contrast and few choices, so nobody has to work out where they are.",
        ],
        figure: {
          shots: [phone("neverForget.png", 492, 971, "Your Memories screen listing summarised recordings by date and time")],
          caption: "The memories list: date, time, processing status and a one-line summary.",
        },
      },
    ],
  },
  {
    id: 10,
    title: "Eclipse Intel",
    description:
      "A threat intelligence platform that pulls ransomware, dark web and exposed credential data into one place, with AI-assisted analysis.",
    imageUrl: "/projects/eclipse-intel.png",
    link: "/projects/nda",
    linkLabel: "Why details are limited",
    tone: "#16301f",
    myRole: [
      "Backend development (primary)",
      "API design",
      "System architecture",
      "Database modeling",
      "AI integration (LangChain/LangGraph)",
      "Frontend development",
      "Product planning",
    ],
    stack: ["LangChain", "LangGraph"],
    hero: {
      shots: [
        wide("eclipse-intel.png", 1919, 970, "Eclipse Intel dashboard with attack totals, activity comparison chart and a personalised victim feed"),
      ],
      caption: "The dashboard: what changed this month, who is active and who is being targeted.",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "Intelligence on ransomware groups and dark web actors is scattered across many sources. Security teams end up checking them by hand, and tend to learn about a compromise after it is already public.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "Eclipse Intel collects ransomware victim data, forum posts and exposed credentials from multiple sources into a single dashboard.",
          "The overview answers the first questions an analyst asks: how many attacks, which group, which sector, which country, and how that compares with the previous period. AI analysis on top helps surface trends and likely compromises earlier.",
        ],
      },
    ],
  },
  {
    id: 11,
    title: "Eclipse Intel Landing Page",
    description:
      "The marketing site for Eclipse Intel, with an interactive 3D globe, animated storytelling and a CMS-backed blog.",
    imageUrl: "/projects/eclipse-landing.png",
    link: "https://eclipseintel.com",
    linkLabel: "Visit eclipseintel.com",
    tone: "#0c2b33",
    myRole: [
      "Planning",
      "Frontend architecture",
      "Frontend development (Next.js)",
      "Animation & 3D (Framer Motion, GSAP, Three.js)",
      "Sanity CMS integration",
      "UI/UX design",
    ],
    stack: ["Next.js", "Three.js", "GSAP", "Framer Motion", "Sanity"],
    hero: {
      shots: [
        wide("eclipse-landing/hero.jpg", 1778, 1125, "Eclipse Intel hero with a dotted 3D globe behind the headline", "eclipseintel.com"),
      ],
      caption: "The opening screen, built around the 3D globe.",
    },
    story: [
      {
        heading: "The brief",
        body: [
          "Threat intelligence is abstract. The site had to make a data product feel tangible to security teams while staying fast on desktop and mobile.",
        ],
      },
      {
        heading: "Showing the product",
        body: [
          "After the hero, the story moves to the dashboard itself, so visitors see what they would actually be working in.",
        ],
        figure: {
          shots: [
            wide("eclipse-landing.png", 1915, 962, "Section headed See Emerging Cyber Threats Before They Strike with layered dashboard screens", "eclipseintel.com"),
          ],
          caption: "Layered product screens beside the core promise.",
        },
      },
      {
        heading: "Explaining the platform",
        body: [
          "The capabilities are laid out as one uneven grid, so they read as parts of a single system. A CMS-powered blog runs on Sanity.",
        ],
        figure: {
          shots: [
            wide("eclipse-landing/features.jpg", 1778, 1125, "Platform features grid covering AI analyst, supply chain, ransomware, dark web, credential and threat actor intelligence", "eclipseintel.com"),
          ],
          caption: "The platform features grid.",
        },
      },
    ],
  },
  {
    id: 12,
    title: "Blosical",
    description:
      "A home for independent artists: every song gets its own project, and every artist gets a storefront to sell from.",
    imageUrl: "/projects/blosical/home.jpg",
    link: "https://blosical.com",
    linkLabel: "Visit blosical.com",
    tone: "#3f0a3c",
    myRole: [
      "Backend development (primary)",
      "System architecture",
      "Stripe payment integration",
      "Shippo shipping integration",
      "Database modeling",
      "Frontend development",
      "Product planning",
    ],
    stack: ["Next.js", "React", "TypeScript", "Express", "Prisma", "Redis", "Stripe"],
    hero: {
      shots: [
        wide("blosical/home.jpg", 1778, 1125, "Blosical home page reading Store, Share and Sell Your Music like Majors above a vinyl record", "blosical.com"),
      ],
      caption: "blosical.com opens on a record that plays as you scroll.",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "A song is a small company. It has founders, a deal between them, a shared drive and a ledger, and usually none of it is written down.",
          "Lyrics sit in a notes app, mixes in drive links, agreements in email threads, and merch and tickets on separate platforms again.",
        ],
      },
      {
        heading: "A project for every song",
        body: [
          "Blosical follows a track through four stages: write it, build it, own it, pitch it. Lyrics and voice memos, stems and versions, splits and agreements, then metadata, ISRCs and royalties all stay with the song they belong to.",
        ],
        figure: {
          shots: [
            wide("blosical/write.jpg", 1778, 1125, "Write it chapter showing a draft song with tagged hook, voice note and bar", "blosical.com"),
          ],
          caption: "Chapter one: lyrics and the melody, captured side by side.",
        },
      },
      {
        heading: "A storefront for the fans",
        body: [
          "On store.blosical.com an artist claims a page, arranges its sections and sells music, digital exclusives, merch and tickets from one link, with a fan community alongside.",
        ],
        figure: {
          shots: [
            wide("blosical/store.jpg", 1778, 1125, "Storefront page reading Give your fans one place to find everything, above a phone preview", "store.blosical.com"),
            wide("blosical/sell.jpg", 1778, 1125, "Cards for music, tickets, merch and links connected to the Blosical mark", "store.blosical.com"),
          ],
          caption: "The storefront pitch, and what can be sold through it.",
        },
      },
      {
        heading: "Running the business",
        body: [
          "Behind the storefront is a dashboard for products, orders, revenue and page views, with Stripe handling payments and Shippo handling shipping.",
        ],
        figure: {
          shots: [
            wide("blosical/dashboard.jpg", 1778, 1125, "Storefront dashboard preview showing products, orders, revenue and page views", "store.blosical.com"),
          ],
          caption: "The artist dashboard, as previewed on the storefront site.",
        },
      },
    ],
  },
  {
    id: 13,
    title: "CrawlnStalk",
    description:
      "A website change tracker that checks pages, PDFs and whole sites on your schedule and shows exactly what changed.",
    imageUrl: "/projects/crawlnstalk.png",
    link: "https://stalk-web-iota.vercel.app/",
    linkLabel: "Open CrawlnStalk",
    tone: "#10246b",
    myRole: [
      "Product planning",
      "System architecture",
      "Frontend development (React)",
      "Backend development (Go)",
      "Crawler & background jobs",
      "Database modeling",
      "Deployment",
    ],
    stack: ["React", "Vite", "Go", "PostgreSQL", "S3", "Docker"],
    hero: {
      shots: [
        wide("crawlnstalk.png", 1900, 980, "CrawlnStalk landing page reading Catch changes without the refresh, with an example price drop", "stalk-web-iota.vercel.app"),
      ],
      caption: "Paste a URL to start tracking it.",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "Prices drop, stock returns and deadlines move without notice. Refreshing by hand is tedious, and when a page does change it is hard to spot what is different.",
        ],
      },
      {
        heading: "Watching a page",
        body: [
          "Pick a page, a PDF or a whole site, narrow it to the region that matters, and choose how often to check. Pages that need JavaScript can be rendered in a real browser first.",
          "Changes show up as inline text diffs and before-and-after screenshots, with searchable history, a check timeline, CSV export and email notifications.",
        ],
        figure: {
          shots: [phone("crawlnstalk-mobile.png", 390, 844, "CrawlnStalk on a phone with the URL field and an example change card")],
          caption: "The landing page on a phone.",
        },
      },
      {
        heading: "Under the hood",
        body: [
          "A React front end talks to a Go API. Background workers schedule and run the checks, PostgreSQL holds monitors and history, and screenshots can be kept in private S3 storage.",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Mi Amor",
    description:
      "A playful certificate maker for relationships, situationships and breakups, shareable as a link or image.",
    imageUrl: "/projects/mi-amor/home.jpg",
    link: "https://mi-amor-sandy.vercel.app/",
    linkLabel: "Make a certificate",
    tone: "#4a1f33",
    myRole: [
      "Product planning",
      "Architecture",
      "Frontend development (Astro)",
      "Server-side rendering & share images",
      "Analytics integration",
      "UI/UX design",
    ],
    stack: ["Astro", "TypeScript", "Vercel"],
    hero: {
      shots: [
        wide("mi-amor/home.jpg", 1900, 980, "Mi Amor home page asking So, what are we, with certificate options and a live preview", "mi-amor-sandy.vercel.app"),
      ],
      caption: "Choosing the paperwork, with the certificate updating live.",
    },
    story: [
      {
        heading: "The question",
        body: [
          "Putting a label on things is awkward. A certificate worth sending to the group chat makes the question easier to ask, or lets you make the lack of an answer official.",
        ],
      },
      {
        heading: "Three kinds of paperwork",
        body: [
          "Pick one, add two names, share it. Each type has its own colour, wording and status stamp.",
        ],
        figure: {
          shots: [
            phone("mi-amor/situationship.jpg", 750, 1688, "Situationship certificate for Alex and Sam, status complicated"),
            phone("mi-amor/relationship.jpg", 750, 1688, "Relationship certificate for Alex and Sam, status together"),
            phone("mi-amor/breakup.jpg", 750, 1688, "Breakup certificate for Alex and Sam, status over"),
          ],
          caption: "What the person receiving the link sees.",
        },
      },
      {
        heading: "Nothing to sign up for",
        body: [
          "There are no accounts and no database. The certificate lives in its URL, and each shared link renders its own social preview image on demand.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "First Startup",
    description:
      "A corporate website for a finance company to expand reach and simplify service access.",
    imageUrl: "/projects/firstStartup.png",
    link: "https://www.firststartup.in/",
    linkLabel: "Visit firststartup.in",
    tone: "#552a2a",
    myRole: [
      "Planning & stakeholder discussions",
      "System architecture",
      "Frontend development",
      "Backend development",
      "Information architecture",
      "UI/UX design",
    ],
    hero: {
      shots: [
        wide("firstStartup2.png", 1900, 965, "First Startup home page reading Register Your Startup in just 3 easy steps", "firststartup.in"),
      ],
      caption: "A home page that leads with registration.",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "Company registration and compliance are confusing to read about online. The business needed a clear presence that earns trust and helps people ask for the right service.",
        ],
      },
      {
        heading: "Making enquiry easy",
        body: [
          "Prices are stated up front and the consultation form sits beside them. A short four-step strip explains what happens after you submit.",
        ],
        figure: {
          shots: [
            wide("firstStartup.png", 1897, 963, "Registration screen with prices for four company types beside a consultation form", "firststartup.in"),
          ],
          caption: "Prices and the consultation form on one screen.",
        },
      },
    ],
  },
  {
    id: 4,
    title: "Kaizen Notes",
    description:
      "A centralized notes repository for AKTU students to access subject-wise study material.",
    imageUrl: "/projects/notes.png",
    link: "",
    tone: "#141a40",
    myRole: [
      "Planning & student research",
      "System architecture",
      "Frontend development",
      "Backend development",
      "Content structure",
      "UI/UX design",
    ],
    hero: {
      shots: [wide("notes.png", 1919, 915, "Kaizen Notes home with study material cards for year one and year two")],
      caption: "Material is chosen by year first.",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "AKTU students struggle to find reliable, organised study material.",
        ],
      },
      {
        heading: "The structure",
        body: [
          "Notes are organised the way students already think about them: year, then subject. The path to a file stays short and predictable.",
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Playgamez",
    description:
      "A browser games site with a catalogue organised by category.",
    imageUrl: "/projects/playgamez.png",
    link: "https://playgamez.in/",
    linkLabel: "Visit playgamez.in",
    tone: "#2a1a5e",
    myRole: [
      "Planning",
      "System architecture",
      "Frontend development",
      "Backend development",
      "Game catalogue structure",
      "UI/UX design",
    ],
    hero: {
      shots: [wide("playgamez.png", 1918, 729, "PlayGamez welcome screen with three featured games", "playgamez.in")],
      caption: "Featured games on the first screen.",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "A large pile of casual games is hard to browse. People need to get from curious to playing in as few steps as possible.",
        ],
      },
      {
        heading: "Organised by category",
        body: [
          "The catalogue is split into categories with their own colours, so visitors can go straight to the kind of thing they came for.",
        ],
        figure: {
          shots: [wide("playgamez/how-to-play.jpg", 1778, 1125, "How to play steps and newsletter sign-up", "playgamez.in")],
          caption: "Browse, click and play, stated in three steps.",
        },
      },
    ],
  },
  {
    id: 9,
    title: "Bidding Portal",
    description:
      "A CRM system designed to streamline tender and bidding management.",
    imageUrl: "/projects/bidding-portal.png",
    link: "/projects/nda",
    linkLabel: "Why details are limited",
    tone: "#54301f",
    myRole: [
      "Planning & stakeholder interviews",
      "System architecture",
      "Frontend development",
      "Backend development",
      "Database modeling",
      "UI/UX design",
    ],
    hero: {
      shots: [wide("bidding-portal.png", 1902, 998, "Admin dashboard with client, employee, bid and revenue totals, monthly bids chart and recent bids")],
      caption: "The admin dashboard, shown with test data.",
    },
    story: [
      {
        heading: "The problem",
        body: [
          "Manual tender management is inefficient and error-prone, with bids, workflows and decisions hard to keep track of.",
        ],
      },
      {
        heading: "One place for every bid",
        body: [
          "The portal centralises tender data and tracks bidding workflows. Admins see clients, employees, monthly bids and revenue at a glance, along with who is getting bids approved.",
        ],
      },
    ],
  },
];

export function getProjectById(id: number): ProjectDetail | undefined {
  return projects.find((project) => project.id === id);
}
