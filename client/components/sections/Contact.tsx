import { useEffect, useState } from "react";
import { Check, Clock, Copy, Send } from "lucide-react";
import Section from "@/components/Section";
import SocialLinks from "@/components/SocialLinks";
import { contactItems } from "@/data/contact";
import { personalInfo } from "@/data/personal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <Section
      id="contact"
      index="06 — Contact"
      title="Get In"
      highlight="Touch"
      maxWidth="max-w-5xl"
      subtitle={
        <p className="flex items-center justify-center gap-2">
          <Clock size={14} className="text-[#22D3EE]" aria-hidden="true" />
          <span>Usually replies within 24 hours</span>
        </p>
      }
    >
      <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#22D3EE] via-[#A78BFA] to-[#F472B6]" aria-hidden="true" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {contactItems.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <div className="flex flex-col items-center text-center gap-3 p-5 sm:p-6 glass-card glass-card-hover rounded-2xl hover:-translate-y-1 h-full min-h-[170px] justify-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 border border-[#22D3EE]/30 flex items-center justify-center flex-shrink-0">
                  <Icon className="text-[#22D3EE]" size={24} aria-hidden="true" />
                </div>
                <div className="w-full">
                  <p className="text-[#9CA0B5] text-xs sm:text-sm mb-1">{label}</p>
                  <p className="text-[#F4F4F4] text-sm font-medium break-words">{value}</p>
                </div>
              </div>
            );

            return href ? (
              <a key={label} href={href} className="block h-full rounded-2xl">
                {content}
              </a>
            ) : (
              <div key={label} className="block h-full">
                {content}
              </div>
            );
          })}
        </div>

        <div className="text-center border-t border-white/10 pt-8">
          <p className="text-sm sm:text-base text-[#C7C9D9] mb-6 max-w-xl mx-auto">
            Feel free to reach out via email or phone. I&apos;m always interested in hearing about exciting projects
            and opportunities.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mb-8">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold bg-gradient-to-r from-[#22D3EE] to-[#A78BFA] text-[#0A0A0F] hover:shadow-xl hover:shadow-[#22D3EE]/40 transition-shadow duration-300"
            >
              <Send size={17} aria-hidden="true" />
              Send an Email
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold glass-card glass-card-hover text-[#F4F4F4]"
            >
              {copied ? (
                <Check size={17} className="text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy size={17} aria-hidden="true" />
              )}
              {copied ? "Email copied!" : "Copy Email"}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>

          <SocialLinks />
        </div>
      </div>
    </Section>
  );
}
