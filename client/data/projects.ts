export type Project = {
  title: string;
  tagline: string;
  description: string;
  highlights?: string[];
  tech: string[];
  size: "large" | "small";
  accent: "cyan" | "violet";
  /** Short status badge, e.g. "Live" or "In production". */
  status?: string;
  /** Runs on a company network only — shown instead of a code link. */
  internal?: boolean;
  /** Public repository. Leave out for private / client work. */
  githubUrl?: string;
  /** Live site or store listing. */
  liveUrl?: string;
  /** Button text for liveUrl (default "Visit live site"). */
  liveLabel?: string;
};

// Layout: 3-column grid — a "large" card spans 2 columns.
export const projects: Project[] = [
  {
    title: "Build Center",
    tagline: "E-commerce & CRM platform for construction supplies",
    description:
      "Online store where customers order construction materials, electrical, plumbing and tools from their phone — in Kurdish, with a full right-to-left interface — plus a separate admin portal for running the shop.",
    highlights: [
      "Customer storefront and admin portal, both built in Next.js",
      "Java Spring Boot REST API with PostgreSQL",
      "Passwordless sign-in with email and WhatsApp OTP",
      "Dockerized and deployed on DigitalOcean behind Nginx",
    ],
    tech: ["Next.js", "Spring Boot", "PostgreSQL", "Docker", "Nginx", "DigitalOcean"],
    size: "large",
    accent: "cyan",
    status: "Live",
    liveUrl: "https://www.buildcenteriq.com/",
  },
  {
    title: "IT Ticket Management System",
    liveUrl: "https://support.hiwarauf.com/",
    liveLabel: "View sign-in portal",
    tagline: "Enterprise helpdesk with Microsoft SSO",
    description:
      "Internal helpdesk in production serving 150+ users: full ticket lifecycle, role-based workflows, audit-friendly history, and tenant-restricted Microsoft Entra ID sign-in (OAuth 2.0 / OIDC).",
    tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Docker", "Entra ID"],
    size: "small",
    accent: "violet",
    status: "In production",
  },
  {
    title: "ELMS — Employee Lifecycle Management System",
    tagline: "Employee onboarding & offboarding across departments",
    description:
      "Internal system every employee is onboarded and offboarded through, holding around 200 employee records. Each department has its own role and checklist for every employee.",
    highlights: [
      "Role-based workflow across HR, Administration, IT, Finance and HSE",
      "Microsoft Entra ID sign-in (tenant SSO)",
      "Automated email notifications at every stage",
      "Full onboarding / offboarding history per employee",
    ],
    tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Docker", "Entra ID"],
    internal: true,
    size: "small",
    accent: "cyan",
    status: "In production",
  },
  {
    title: "Space Note",
    tagline: "AI-powered learning assistant",
    description:
      "Cross-platform learning app with AI summarization, interactive quiz creation, text-to-speech playback, rich text editing, and cloud note sharing and collaboration.",
    tech: ["Flutter", "NestJS", "PostgreSQL"],
    size: "small",
    accent: "violet",
  },
  {
    title: "Tourism & Events Booking",
    tagline: "Mobile reservations & ticketing",
    description:
      "Cross-platform app for discovering and booking tourism places, restaurants and cafés, and buying concert and event tickets with date/time selection and scannable tickets.",
    tech: ["Flutter", "Dart", "Supabase"],
    size: "small",
    accent: "cyan",
  },
];
