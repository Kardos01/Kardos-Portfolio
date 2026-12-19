import { Code2, Server, Cloud, Database, ShieldCheck, MonitorSmartphone } from "lucide-react";

export const skills = [
  {
    category: "Frontend & Mobile",
    icon: Code2,
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Flutter (Dart)"],
  },
  {
    category: "Backend & APIs",
    icon: Server,
    items: ["Java", "Spring Boot", "NestJS", "Node.js", "REST APIs", "Auth & OTP", "RBAC", "C# / .NET"],
  },
  {
    category: "Databases & Deployment",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "Docker", "Docker Compose", "Nginx", "DigitalOcean", "Linux", "Git"],
  },
  {
    category: "Microsoft Stack",
    icon: Cloud,
    items: ["Entra ID (Azure AD)", "Tenant SSO", "Microsoft 365", "SharePoint", "Power Automate", "Power Apps", "Dataverse"],
  },
  {
    category: "Security & Networking",
    icon: ShieldCheck,
    items: ["FortiGate", "Firewall Policies", "VLANs", "VPN", "UniFi", "UNV CCTV"],
  },
  {
    category: "Devices & IT Support",
    icon: MonitorSmartphone,
    items: ["Microsoft Intune", "Active Directory", "Windows", "Hardware Support"],
  },
];
