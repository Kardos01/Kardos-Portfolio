import { Mail } from "lucide-react";
import { socialLinks } from "@/data/social";
import { personalInfo } from "@/data/personal";

type Props = {
  size?: number;
  className?: string;
  itemClassName?: string;
};

export default function SocialLinks({
  size = 20,
  className = "flex justify-center gap-3 sm:gap-4",
  itemClassName = "p-3 rounded-xl glass-card glass-card-hover text-[#22D3EE] hover:text-cyan-300 hover:scale-110",
}: Props) {
  return (
    <ul className={className}>
      {socialLinks.map(({ key, href, label, icon: Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            title={label}
            className={`inline-flex ${itemClassName}`}
          >
            <Icon size={size} aria-hidden="true" />
          </a>
        </li>
      ))}
      <li>
        <a
          href={`mailto:${personalInfo.email}`}
          aria-label="Email"
          title="Email"
          className={`inline-flex ${itemClassName}`}
        >
          <Mail size={size} aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
