export type ProjectSlug = "minddo" | "storynest" | "sellory";

export type ScreenVariant =
  | "workspaces"
  | "checklist"
  | "grocery"
  | "expenses"
  | "habits"
  | "assistant"
  | "notes"
  | "calendar"
  | "weekly"
  | "story-canvas"
  | "audio"
  | "reader"
  | "responsive"
  | "governance"
  | "catalog"
  | "inventory"
  | "orders"
  | "analytics";

export interface ProjectScreenshot {
  id: string;
  title: string;
  caption: string;
  badge: string;
  /**
   * Drop a real screenshot into `public/projects/<slug>/<id>.png` (or `.webp`)
   * and it will automatically render via `next/image`.
   */
  imagePath: string;
  variant: ScreenVariant;
  screenItems: readonly string[];
}

export interface ProjectArchitecturePoint {
  label: string;
  detail: string;
}

export type ProjectFeatureIcon =
  | "checklist"
  | "shopping"
  | "notes"
  | "calendar"
  | "utensils"
  | "repeat"
  | "sparkles"
  | "database"
  | "shield"
  | "users"
  | "package"
  | "receipt"
  | "chart"
  | "building"
  | "book"
  | "volume"
  | "layout"
  | "smartphone";

export interface ProjectFeatureCard {
  title: string;
  description: string;
  icon: ProjectFeatureIcon;
}

export interface ProjectSpotlightHighlight {
  badge: string;
  title: string;
  summary: string;
  points: readonly ProjectArchitecturePoint[];
}

export interface Project {
  slug: ProjectSlug;
  index: string;
  title: string;
  category: string;
  role: string;
  scope: string;
  status: string;
  tagline: string;
  subtitle?: string;
  summary: string;
  problem: string;
  architecture: string;
  architecturePoints: readonly ProjectArchitecturePoint[];
  features: readonly string[];
  featureCards: readonly ProjectFeatureCard[];
  spotlightHighlight: ProjectSpotlightHighlight;
  techStack: readonly string[];
  skillAliases: readonly string[];
  liveUrl?: string;
  demoNote?: string;
  githubUrl: string;
  homeImagePath?: string;
  screenshots: readonly ProjectScreenshot[];
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "minddo",
    index: "01",
    title: "Minddo",
    category: "Personal Productivity Application",
    role: "Frontend & Full-Stack Developer",
    scope: "Responsive Life-Management PWA",
    status: "Live Production",
    tagline:
      "All-in-one personal life-management workspace powered by SAM (Smart Action Manager).",
    summary:
      "Minddo is an all-in-one personal life-management workspace designed to turn daily mental clutter into one calm, connected system—powered by SAM (Smart Action Manager).",
    problem:
      "Everyday planning usually breaks apart across disconnected to-do apps, notes, habit trackers, meal planners, and expense sheets. Inspired by the real-world challenge of managing busy household and personal responsibilities, Minddo unifies tasks, groceries, meals, habits, finances, notes, brain dumps, and calendar reminders into a single responsive PWA—where features connect directly to one another and SAM lets you query or organize your day using natural language or voice.",
    architecture:
      "Minddo uses a centralized Redux Toolkit store across seven domain modules so updates—like exporting meal ingredients to groceries or confirming a SAM action—sync across the UI immediately. Data is persisted in Supabase with Row Level Security (RLS) isolating each user's records, backed by an automatic localStorage fallback when offline or unconfigured. SAM never touches the database directly: requests route through a controlled /api/sam serverless boundary to OpenAI (with a built-in local rule-based fallback), and mutations require explicit user confirmation before dispatching.",
    architecturePoints: [
      {
        label: "Centralized Redux & Sync",
        detail:
          "Redux Toolkit coordinates seven domain modules so meal ingredient exports and confirmed SAM actions update the UI immediately.",
      },
      {
        label: "Supabase RLS & Offline Fallback",
        detail:
          "Supabase Auth, PostgreSQL, Realtime, and Row Level Security isolate user data, with automatic localStorage fallback when offline.",
      },
      {
        label: "Controlled /api/sam Boundary",
        detail:
          "Requests route through /api/sam to OpenAI (with a local rule-based fallback), separating read-only queries from confirmed write actions.",
      },
    ],
    features: [
      "Tasks, drag-and-drop Kanban board, subtasks, and 15/25/50-minute Focus Mode timer.",
      "Weekly and monthly grocery lists synced with a visual weekly grocery budget tracker.",
      "Expense and income tracking with category breakdowns, weekly cashflow trends, and prepared receipt upload flow.",
      "Habits and custom-day routines with streak tracking, pause/resume, and an 84-day consistency heatmap.",
      "Weekly meal planner with validated ingredient suggestions and one-click export to grocery lists.",
      "Calendar month/week/day views with timed reminders and an in-app Notification Center.",
      "Searchable notes with image/PDF attachments plus Brain Dump auto-sorting into tasks and groceries.",
      "SAM (Smart Action Manager) text-and-voice assistant with live context and confirmation cards.",
      "Unified Dashboard, Weekly Reset review, one-click Demo Mode, Light/Dark mode, and installable PWA support.",
    ],
    featureCards: [
      {
        title: "Tasks, Kanban Board & Focus Mode",
        description:
          "Organize daily tasks with priorities, due dates, subtasks, search, and filters—switch between List and drag-and-drop Kanban board views, or launch a built-in 15/25/50-minute Focus Mode timer.",
        icon: "checklist",
      },
      {
        title: "Grocery Lists & Weekly Budget",
        description:
          "Manage weekly and monthly shopping lists with real-time syncing alongside a visual weekly grocery budget tracker.",
        icon: "shopping",
      },
      {
        title: "Expense & Income Tracking",
        description:
          "Monitor income, spending, category breakdowns, and weekly cashflow trends, with a receipt upload flow prepared for future Vision OCR extraction.",
        icon: "receipt",
      },
      {
        title: "Habits & Consistency Heatmap",
        description:
          "Build daily or custom-day routines with streak tracking, pause/resume support, and an 84-day consistency heatmap.",
        icon: "repeat",
      },
      {
        title: "Weekly Meal Planner & Smart Ingredients",
        description:
          "Plan breakfast, lunch, dinner, and snacks across the week, generate validated ingredient suggestions for global dishes, and send ingredients straight to your grocery list.",
        icon: "utensils",
      },
      {
        title: "Calendar & Smart Reminders",
        description:
          "Visualize priority-coded tasks across month, week, and day views with timed reminders and an in-app Notification Center.",
        icon: "calendar",
      },
      {
        title: "Notes, Attachments & Brain Dump",
        description:
          "Capture searchable notes with image/PDF attachments, or unload messy thoughts into Brain Dump to automatically sort them into tasks and grocery items.",
        icon: "notes",
      },
      {
        title: "SAM (Smart Action Manager)",
        description:
          "A conversational text-and-voice assistant connected across tasks, groceries, meals, habits, expenses, notes, and reminders—answering schedule questions from live context and generating confirmation cards before saving changes.",
        icon: "sparkles",
      },
      {
        title: "Dashboard, Weekly Reset & Demo Mode",
        description:
          "Start each day from a unified snapshot of priorities and habits, review weekly wins in Weekly Reset, or explore immediately via one-click Demo Mode—with Light/Dark mode and installable PWA support.",
        icon: "layout",
      },
    ],
    spotlightHighlight: {
      badge: "Core Highlight",
      title: "SAM (Smart Action Manager) & Resilient State",
      summary:
        "SAM routes through a controlled /api/sam serverless boundary with confirmation cards before mutating Redux state, backed by Supabase RLS and automatic localStorage fallback.",
      points: [
        {
          label: "Predictable AI Confirmation Flow",
          detail:
            "Separates read-only queries from write actions, preserves date context, and requires confirmation before saving changes.",
        },
        {
          label: "Supabase RLS + Offline Fallback",
          detail:
            "Row Level Security isolates user records while automatic localStorage fallback keeps updates responsive offline.",
        },
      ],
    },
    techStack: [
      "React 19",
      "Vite (PWA)",
      "Redux Toolkit",
      "Supabase",
      "Tailwind CSS",
      "React Router",
      "OpenAI API",
    ],
    skillAliases: [
      "React",
      "React 19",
      "React.js",
      "JavaScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Vite",
      "Redux Toolkit",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "GitHub",
      "Responsive Web Design",
      "Reusable Components",
      "Component Architecture",
    ],
    liveUrl: "https://minddo-tau.vercel.app/login",
    demoNote: "No account needed — click Demo Mode on the login page.",
    githubUrl: "https://github.com/Thehsina/Minddo",
    homeImagePath: "/projects/minddo/cover.png",
    screenshots: [
      {
        id: "task-dashboard",
        title: "Tasks, Kanban Board & Focus Mode",
        caption:
          "List and drag-and-drop Kanban views with subtasks, priorities, search, filters, and a 15/25/50-minute Focus Mode timer.",
        badge: "Tasks · 01",
        imagePath: "/projects/minddo/task-dashboard.png",
        variant: "checklist",
        screenItems: [
          "List & Kanban board views",
          "Subtasks, priorities & filters",
          "15/25/50-min Focus timer",
        ],
      },
      {
        id: "grocery",
        title: "Grocery Lists & Weekly Budget",
        caption:
          "Weekly and monthly shopping lists with real-time syncing and a visual weekly grocery budget tracker.",
        badge: "Grocery · 02",
        imagePath: "/projects/minddo/grocery.png",
        variant: "grocery",
        screenItems: [
          "Weekly & monthly lists",
          "Real-time list syncing",
          "Weekly grocery budget tracker",
        ],
      },
      {
        id: "expenses",
        title: "Expense & Income Tracking",
        caption:
          "Income, spending, category breakdowns, weekly cashflow trends, and a receipt upload flow prepared for Vision OCR.",
        badge: "Finances · 03",
        imagePath: "/projects/minddo/expenses.png",
        variant: "expenses",
        screenItems: [
          "Income & category breakdowns",
          "Weekly cashflow trends",
          "Receipt upload flow",
        ],
      },
      {
        id: "habits",
        title: "Habits & Consistency Heatmap",
        caption:
          "Daily or custom-day routines with streak tracking, pause/resume support, and an 84-day consistency heatmap.",
        badge: "Habits · 04",
        imagePath: "/projects/minddo/habits.png",
        variant: "habits",
        screenItems: [
          "84-day consistency heatmap",
          "Streaks & pause/resume",
          "Custom-day routines",
        ],
      },
      {
        id: "weekly-meals",
        title: "Weekly Meal Planner & Smart Ingredients",
        caption:
          "Plan breakfast, lunch, dinner, and snacks across the week, generate validated dish ingredients, and send them to groceries.",
        badge: "Meals · 05",
        imagePath: "/projects/minddo/weekly-meals.png",
        variant: "weekly",
        screenItems: [
          "Breakfast to dinner grid",
          "Validated dish ingredients",
          "One-click grocery export",
        ],
      },
      {
        id: "calendar-notifications",
        title: "Calendar & Smart Reminders",
        caption:
          "Priority-coded tasks across month, week, and day views with timed reminders and an in-app Notification Center.",
        badge: "Calendar · 06",
        imagePath: "/projects/minddo/calendar-notifications.png",
        variant: "calendar",
        screenItems: [
          "Month, Week & Day views",
          "Timed reminders",
          "In-app Notification Center",
        ],
      },
      {
        id: "notes",
        title: "Notes, Attachments & Brain Dump",
        caption:
          "Searchable notes with image/PDF attachments plus Brain Dump sorting messy thoughts into tasks and grocery items.",
        badge: "Notes · 07",
        imagePath: "/projects/minddo/notes.png",
        variant: "notes",
        screenItems: [
          "Image & PDF attachments",
          "Brain Dump auto-sorting",
          "Searchable notes archive",
        ],
      },
      {
        id: "sam-assistant",
        title: "SAM (Smart Action Manager)",
        caption:
          "Conversational text-and-voice assistant answering live schedule queries and generating confirmation cards before saving changes.",
        badge: "SAM AI · 08",
        imagePath: "/projects/minddo/sam-assistant.png",
        variant: "assistant",
        screenItems: [
          "Text & voice input",
          "Live workspace context",
          "Action confirmation cards",
        ],
      },
      {
        id: "dashboard-reset",
        title: "Dashboard, Weekly Reset & Demo Mode",
        caption:
          "Unified daily snapshot, Weekly Reset review, one-click Demo Mode, Light/Dark themes, and installable PWA support.",
        badge: "Dashboard · 09",
        imagePath: "/projects/minddo/dashboard.png",
        variant: "reader",
        screenItems: [
          "Unified daily snapshot",
          "Weekly Reset & Demo Mode",
          "Light/Dark & installable PWA",
        ],
      },
    ],
  },
  {
    slug: "sellory",
    index: "02",
    title: "Sellory",
    category: "Multi-Tenant Commerce SaaS",
    role: "Full-Stack Frontend Engineer",
    scope: "Multi-Tenant Commerce Operations",
    status: "Live Production",
    tagline: "Sell anywhere. Track everything.",
    subtitle:
      "Multi-tenant commerce operations platform for growing brands.",
    summary:
      "A multi-tenant commerce operations platform built to help growing brands run their entire day-to-day workflow from one centralized workspace.",
    problem:
      "Independent sellers and multi-channel brands often juggle spreadsheets, chat DMs, and disconnected tools for customers, stock, orders, and billing. Sellory unifies social, online, and in-person commerce into a single workspace—connecting multi-channel order intake, real-time inventory movements, invoicing, payment collection, and analytics under strict tenant isolation and role-based security.",
    architecture:
      "Built with Next.js App Router, Server Actions, and TypeScript, backed by Supabase Auth/SSR/Storage, PostgreSQL Row Level Security and atomic RPCs, Zod schema validation, Tailwind CSS, and Recharts analytics.",
    architecturePoints: [
      {
        label: "Multi-Business Workspaces & RLS",
        detail:
          "Streamlined onboarding, regional currency/timezone config, and PostgreSQL RLS separating owner, admin, and staff roles per tenant.",
      },
      {
        label: "Atomic RPCs & Stock Ledger",
        detail:
          "Atomic PostgreSQL RPCs govern order totals, invoicing, idempotent payments, and auditable stock movements.",
      },
      {
        label: "Operational & Revenue Analytics",
        detail:
          "Interactive Recharts views track booked revenue vs. collected payments, channel performance, top products, and receivables.",
      },
    ],
    features: [
      "Multi-business workspaces with regional currency/timezone config and instant brand switching.",
      "Role-based access control separating owner, admin, and staff permissions via Supabase Auth & PostgreSQL RLS.",
      "Centralized customer CRM (phone, WhatsApp, Instagram handle, delivery notes) & Zod-validated SKU catalog.",
      "Real-time inventory with low-stock thresholds and auditable movement ledger (initial, restock, sale, return, adjustment).",
      "Multi-channel orders across Instagram, WhatsApp, website, and in-person sales with atomic RPC totals & idempotent payments.",
      "Interactive Recharts revenue, channel, top-product, and receivables analytics.",
    ],
    featureCards: [
      {
        title: "Multi-Business Workspaces",
        description:
          "Streamlined business onboarding, regional currency/timezone configuration, and seamless workspace switching across multiple brands under one account.",
        icon: "building",
      },
      {
        title: "Role-Based Access & RLS Security",
        description:
          "Supabase authentication paired with PostgreSQL Row Level Security (RLS) policies separating owner, admin, and staff permissions per business tenant.",
        icon: "shield",
      },
      {
        title: "Customers & Product Catalog",
        description:
          "Centralized customer profiles (phone, WhatsApp, Instagram handle, delivery notes) alongside categorized product catalogs with SKU tracking, pricing margins, image uploads, and Zod validation.",
        icon: "users",
      },
      {
        title: "Real-Time Inventory & Stock Ledger",
        description:
          "Live stock visibility with configurable low-stock thresholds, atomic stock deductions on orders, and an auditable movement ledger (initial, restock, sale, return, adjustment).",
        icon: "package",
      },
      {
        title: "Multi-Channel Orders, Invoices & Payments",
        description:
          "End-to-end order lifecycle across Instagram, WhatsApp, website, and in-person sales—backed by atomic PostgreSQL RPCs for order totals, invoicing, overdue tracking, and idempotent payment recording.",
        icon: "receipt",
      },
      {
        title: "Operational & Revenue Analytics",
        description:
          "Interactive Recharts visualizations tracking booked revenue vs. collected payments, channel performance, top products, and receivables across custom date ranges.",
        icon: "chart",
      },
    ],
    spotlightHighlight: {
      badge: "Security & Architecture",
      title: "PostgreSQL RLS Isolation & Atomic Commerce RPCs",
      summary:
        "Built on Next.js App Router, TypeScript, and Supabase SSR with Zod validation and transactional PostgreSQL RPCs across every order, stock movement, and payment.",
      points: [
        {
          label: "Tenant Isolation via RLS",
          detail:
            "Every table enforces PostgreSQL Row Level Security separating owner, admin, and staff permissions per business tenant.",
        },
        {
          label: "Atomic Orders & Stock Ledger",
          detail:
            "Order totals, invoicing, stock deductions, and idempotent payments execute atomically via PostgreSQL RPCs.",
        },
      ],
    },
    techStack: [
      "Next.js (App Router & Server Actions)",
      "TypeScript",
      "Supabase (Auth, SSR & Storage)",
      "PostgreSQL (Row Level Security & Atomic RPCs)",
      "Tailwind CSS",
      "Zod",
      "Recharts",
    ],
    skillAliases: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "GitHub",
      "Responsive Web Design",
      "Reusable Components",
      "Component Architecture",
    ],
    liveUrl: "https://sellory-nine.vercel.app/",
    githubUrl: "https://github.com/Thehsina/sellory",
    homeImagePath: "/projects/sellory/cover.png",
    screenshots: [
      {
        id: "workspaces",
        title: "Multi-Business Workspaces",
        caption:
          "Guided business onboarding, regional currency/timezone settings, and instant workspace switching under one account.",
        badge: "Multi-Tenant · 01",
        imagePath: "/projects/sellory/workspaces.png",
        variant: "workspaces",
        screenItems: [
          "Business onboarding",
          "Currency & timezone config",
          "Multi-brand switching",
        ],
      },
      {
        id: "role-governance",
        title: "Role-Based Access & RLS Security",
        caption:
          "Supabase Auth and PostgreSQL Row Level Security policies separating owner, admin, and staff access per tenant.",
        badge: "RBAC & RLS · 02",
        imagePath: "/projects/sellory/role-governance.png",
        variant: "governance",
        screenItems: [
          "Owner, admin & staff roles",
          "PostgreSQL RLS isolation",
          "Supabase SSR Auth",
        ],
      },
      {
        id: "customers-products",
        title: "Customers & Product Catalog",
        caption:
          "Customer CRM with WhatsApp/Instagram handles alongside SKU catalogs, margins, image storage, and Zod validation.",
        badge: "CRM & Catalog · 03",
        imagePath: "/projects/sellory/customers-products.png",
        variant: "catalog",
        screenItems: [
          "WhatsApp & IG handles",
          "SKU & margin tracking",
          "Storage uploads & Zod",
        ],
      },
      {
        id: "inventory-tracking",
        title: "Real-Time Inventory & Stock Ledger",
        caption:
          "Low-stock alerts, atomic order stock deductions, and an auditable ledger across restocks, sales, and returns.",
        badge: "Stock Ledger · 04",
        imagePath: "/projects/sellory/inventory-tracking.png",
        variant: "inventory",
        screenItems: [
          "Low-stock thresholds",
          "Atomic order deductions",
          "Auditable stock ledger",
        ],
      },
      {
        id: "orders-invoicing",
        title: "Multi-Channel Orders, Invoices & Payments",
        caption:
          "Instagram, WhatsApp, web, and in-person order workflows backed by atomic PostgreSQL RPCs for invoicing, overdue tracking, and idempotent payments.",
        badge: "Orders & Billing · 05",
        imagePath: "/projects/sellory/orders-invoicing.png",
        variant: "orders",
        screenItems: [
          "IG, WhatsApp & web orders",
          "Invoices & overdue tracking",
          "Idempotent payment RPCs",
        ],
      },
      {
        id: "finance-analytics",
        title: "Operational & Revenue Analytics",
        caption:
          "Recharts dashboards comparing booked revenue vs. collected payments, channel attribution, and receivables.",
        badge: "Analytics · 06",
        imagePath: "/projects/sellory/finance-analytics.png",
        variant: "analytics",
        screenItems: [
          "Booked vs. collected revenue",
          "Channel performance",
          "Receivables by date range",
        ],
      },
    ],
  },
  {
    slug: "storynest",
    index: "03",
    title: "StoryNest",
    category: "Interactive Storytelling",
    role: "Frontend Developer",
    scope: "Interactive Children's Storybook App",
    status: "Live Production",
    tagline:
      "A cozy nest for magical stories. — Read, listen, and dream together.",
    summary:
      "An interactive children's storybook web application designed to turn reading and bedtime into a calm, tactile, and magical experience.",
    problem:
      "Many digital reading tools for kids feel static, noisy, or cluttered with ads and sign-up walls. StoryNest brings together 12 original illustrated stories across five themes (Bedtime, Adventure, Nature, Space, and Friendship) in a distraction-free reader—combining tappable scene animations, synthesized sound effects, read-aloud narration, and private localStorage bookmarks.",
    architecture:
      "Built with React 19, TypeScript, Vite, React Router, Tailwind CSS, and Framer Motion, combining procedural Web Audio API sound effects, hybrid per-page audio with Web Speech API fallback, and private localStorage progress and favorites.",
    architecturePoints: [
      {
        label: "Tactile Motion & Audio",
        detail:
          "Framer Motion springs, floating particle bursts, and procedural Web Audio API chimes bring tappable scene objects to life.",
      },
      {
        label: "Hybrid Narration Flow",
        detail:
          "Per-page narration audio automatically falls back to a female storyteller Web Speech API voice with accessible mute controls.",
      },
      {
        label: "Adaptive Spreads & Storage",
        detail:
          "Desktop keyboard/swipe spreads transition into vertical scroll-snap pages on mobile with private localStorage favorites and bookmarks.",
      },
    ],
    features: [
      "Interactive Illustrated Scenes with Framer Motion animations, floating particle bursts, and Web Audio chimes.",
      "Hybrid Read-Aloud Narration pairing per-page audio with a female storyteller Web Speech API fallback.",
      "Immersive Split-Screen Reader matching custom story atmospheres with Fraunces & DM Sans typography.",
      "Adaptive Desktop & Mobile Flow with keyboard/swipe spreads, scroll-snap reading, and localStorage progress saving.",
    ],
    featureCards: [
      {
        title: "Interactive Illustrated Scenes",
        description:
          "Tappable story objects trigger Framer Motion animations, floating particle bursts, and procedural Web Audio chimes.",
        icon: "sparkles",
      },
      {
        title: "Hybrid Read-Aloud Narration",
        description:
          "Per-page narration audio paired with an automatic female storyteller Web Speech API fallback and mute controls.",
        icon: "volume",
      },
      {
        title: "Immersive Split-Screen Reader",
        description:
          "Distraction-free two-pane layout matching custom story atmospheres with warm, readable typography (Fraunces & DM Sans).",
        icon: "layout",
      },
      {
        title: "Adaptive Desktop & Mobile Flow",
        description:
          "Keyboard and swipe spreads on desktop, switching to vertical scroll-snap reading with local favorites and progress saving on mobile.",
        icon: "smartphone",
      },
    ],
    spotlightHighlight: {
      badge: "Reading UX",
      title: "Tactile Storytelling, Procedural Chimes & Hybrid Voice",
      summary:
        "Pairs custom illustrated story atmospheres and Fraunces & DM Sans typography with Framer Motion interactivity and ad-free local bookmarking.",
      points: [
        {
          label: "Zero Clutter or Sign-Up Walls",
          detail:
            "12 illustrated stories across 5 themes open immediately with localStorage favorites and reading progress.",
        },
        {
          label: "Resilient Audio Engine",
          detail:
            "Per-page recorded narration transitions seamlessly to a Web Speech API storyteller fallback.",
        },
      ],
    },
    techStack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
      "React Router",
      "Web Audio API",
      "Web Speech API",
    ],
    skillAliases: [
      "React",
      "React 19",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
      "React Router",
      "HTML5",
      "CSS3",
      "GitHub",
      "Responsive Web Design",
    ],
    liveUrl: "https://storynest-rosy.vercel.app/",
    githubUrl: "https://github.com/Thehsina/storynest",
    homeImagePath: "/projects/storynest/cover.png",
    screenshots: [
      {
        id: "split-screen-canvas",
        title: "Interactive Illustrated Scenes",
        caption:
          "Tappable story objects trigger Framer Motion animations, floating particle bursts, and procedural Web Audio chimes.",
        badge: "Motion & Audio · 01",
        imagePath: "/projects/storynest/split-screen-canvas.png",
        variant: "assistant",
        screenItems: [
          "Tappable scene objects",
          "Framer Motion particle bursts",
          "Procedural Web Audio chimes",
        ],
      },
      {
        id: "audio-narration",
        title: "Hybrid Read-Aloud Narration",
        caption:
          "Per-page narration audio paired with an automatic female storyteller Web Speech API fallback and mute controls.",
        badge: "Web Speech & Audio · 02",
        imagePath: "/projects/storynest/audio-narration.png",
        variant: "audio",
        screenItems: [
          "Per-page narration audio",
          "Web Speech API fallback",
          "Instant mute controls",
        ],
      },
      {
        id: "interactive-reader",
        title: "Immersive Split-Screen Reader",
        caption:
          "Distraction-free two-pane layout matching custom story atmospheres with Fraunces & DM Sans typography.",
        badge: "Split Reader · 03",
        imagePath: "/projects/storynest/interactive-reader.png",
        variant: "reader",
        screenItems: [
          "5 story themes",
          "Fraunces & DM Sans type",
          "Zero ads or sign-up walls",
        ],
      },
      {
        id: "mobile-responsive",
        title: "Adaptive Desktop & Mobile Flow",
        caption:
          "Keyboard and swipe spreads on desktop, switching to vertical scroll-snap reading and localStorage bookmarks on mobile.",
        badge: "Responsive · 04",
        imagePath: "/projects/storynest/mobile-responsive.png",
        variant: "responsive",
        screenItems: [
          "Desktop keyboard & swipe",
          "Mobile scroll-snap pages",
          "Private localStorage saves",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
