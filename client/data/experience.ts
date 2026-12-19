export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
  tech: string[];
};

// Most recent / primary role first. Kept in sync with the CV (public/KardosAhmed.pdf).
export const experiences: Experience[] = [
  {
    title: "IT Officer",
    company: "Hiwa Rauf for Investment & Development",
    location: "Sulaymaniyah",
    period: "Jan 2026 – Present",
    current: true,
    highlights: [
      "Designed, built and maintain the company's IT Ticket Management System, used by 150+ users for support request intake, assignment and tracking.",
      "Built ELMS (Employee Lifecycle Management System) for onboarding and offboarding: HR, Administration, IT, Finance and HSE each complete their own role-based tasks for every employee, with Microsoft Entra ID sign-in, automated email notifications and records for around 200 employees.",
      "Integrated Microsoft Entra ID sign-in (tenant SSO) and manage app registrations and permissions for internal applications.",
      "Administer the FortiGate 91G firewall — segmented networks, firewall policies, web filtering and secure remote access — and run the UniFi network.",
      "Created Power Automate flows for notifications, approvals and automatic Planner task creation; manage devices via Microsoft Intune and Active Directory.",
    ],
    tech: ["React", "TypeScript", "NestJS", "PostgreSQL", "Docker", "Entra ID", "FortiGate", "UniFi", "Intune"],
  },
  {
    title: "Software Engineer (Freelance)",
    company: "Self-Employed",
    location: "Remote",
    period: "Jun 2024 – Present",
    current: true,
    highlights: [
      "Built Build Center (buildcenteriq.com), a live e-commerce and CRM platform with a Next.js storefront and admin portal, a Spring Boot API, and email + WhatsApp OTP sign-in.",
      "Deliver full-stack web and cross-platform mobile applications using React, Next.js, TypeScript, NestJS, Java Spring Boot, Flutter and PostgreSQL.",
      "Design REST APIs, authentication and role-based access control, and PostgreSQL / MySQL schemas focused on data integrity and performance.",
      "Containerize every project with Docker Compose and deploy on Linux servers (DigitalOcean) behind an Nginx reverse proxy.",
      "Gather requirements with clients and deliver iterative releases with clear technical documentation.",
    ],
    tech: ["Next.js", "React", "Spring Boot", "NestJS", "Flutter", "PostgreSQL", "Docker", "DigitalOcean"],
  },
];
