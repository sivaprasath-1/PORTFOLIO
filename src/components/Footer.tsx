import { ArrowUp, Code2, Github, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#35070D] text-[#FFF2BD] border-t border-[#D9C66A]/20">
      {/* Pale-Yellow Framed Editorial Banner matching reference */}
      <div className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
        <div className="border-4 border-[#F5E99B] bg-[#490A12] px-6 py-10 sm:px-12 sm:py-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-[#F5E99B] sm:text-3xl">
              {PROFILE.fullName}
            </p>
            <p className="mt-2 text-sm font-normal italic text-[#FFF2BD]/90 sm:text-base">
              &ldquo;{PROFILE.footerQuote}&rdquo;
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 self-start md:self-auto border border-[#D9C66A] bg-[#D9C66A] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#35070D] transition-colors hover:bg-[#F5E99B] hover:border-[#F5E99B] whitespace-nowrap shrink-0"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Links & Copyright */}
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between border-b border-[#D9C66A]/20 pb-8">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold tracking-[0.16em] text-[#FFF2BD]/80 transition-colors hover:text-[#F5E99B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#D9C66A] transition-colors hover:text-[#F5E99B]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GITHUB</span>
            </a>

            <a
              href={PROFILE.contact.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#D9C66A] transition-colors hover:text-[#F5E99B]"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>LEETCODE</span>
            </a>

            <a
              href={`mailto:${PROFILE.contact.email}`}
              aria-label="Send email"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#D9C66A] transition-colors hover:text-[#F5E99B]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>EMAIL</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs font-normal text-[#FFF2BD]/70">
          <p className="tabular-nums">
            &copy; {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
          <p>{PROFILE.contact.location}</p>
        </div>
      </div>
    </footer>
  );
}
