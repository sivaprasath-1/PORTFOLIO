import { ArrowDownRight, ArrowUpRight, Code2, Github, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, type ProjectItem } from '../data/portfolioData';
import HeroProjectDeck from './HeroProjectDeck';

interface HeroSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

export default function HeroSection({ onOpenProject }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#650D16] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle deep-burgundy radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(53,7,13,0.55)_0%,transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Vertical Social Rail on Left Edge (desktop) */}
          <div className="hidden xl:flex xl:col-span-1 flex-col items-start justify-center gap-6 self-stretch border-r border-[#D9C66A]/20 pr-4">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-semibold tracking-[0.24em] text-[#F5E99B] transition-colors hover:text-[#FFF2BD] [writing-mode:vertical-rl] rotate-180"
            >
              GITHUB
            </a>
            <span aria-hidden="true" className="h-6 w-[1px] bg-[#D9C66A]/30 mx-1.5" />
            <a
              href={PROFILE.contact.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-semibold tracking-[0.24em] text-[#F5E99B] transition-colors hover:text-[#FFF2BD] [writing-mode:vertical-rl] rotate-180"
            >
              LEETCODE
            </a>
            <span aria-hidden="true" className="h-6 w-[1px] bg-[#D9C66A]/30 mx-1.5" />
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="text-[11px] font-semibold tracking-[0.24em] text-[#F5E99B] transition-colors hover:text-[#FFF2BD] [writing-mode:vertical-rl] rotate-180"
            >
              EMAIL
            </a>
          </div>

          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-semibold tracking-[0.26em] text-[#F5E99B]"
            >
              {PROFILE.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-tight text-[#F5E99B] sm:text-7xl lg:text-[5.25rem]"
            >
              <span className="block">{PROFILE.firstName}</span>
              <span className="block">{PROFILE.lastName}</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
              className="mt-6 max-w-xl font-display text-2xl font-semibold leading-snug tracking-tight text-[#FFF2BD] sm:text-3xl"
            >
              {PROFILE.supportingHeadline}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-[#F5E99B]"
            >
              <span>Computer Science Student</span>
              <span aria-hidden="true">·</span>
              <span>Aspiring Software Developer</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
              className="mt-5 max-w-xl text-base font-normal leading-relaxed text-[#FFF2BD]/90 sm:text-[17px]"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-[#D9C66A] bg-[#D9C66A] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#35070D] transition-colors duration-200 hover:bg-[#F5E99B] hover:border-[#F5E99B] whitespace-nowrap shrink-0"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#F5E99B] bg-transparent px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#F5E99B] transition-colors duration-200 hover:bg-[#490A12] whitespace-nowrap shrink-0"
              >
                <span>GET IN TOUCH</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Social Links Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-9 flex flex-wrap items-center gap-6 border-t border-[#D9C66A]/25 pt-6 text-xs font-semibold tracking-[0.12em] text-[#FFF2BD]"
            >
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#F5E99B]"
              >
                <Github className="h-4 w-4 text-[#D9C66A]" aria-hidden="true" />
                <span>GITHUB</span>
              </a>

              <a
                href={PROFILE.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#F5E99B]"
              >
                <Code2 className="h-4 w-4 text-[#D9C66A]" aria-hidden="true" />
                <span>LEETCODE</span>
              </a>

              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#F5E99B]"
              >
                <Mail className="h-4 w-4 text-[#D9C66A]" aria-hidden="true" />
                <span>EMAIL</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Animated Stacked Featured Project Deck */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-6 xl:col-span-5"
          >
            <HeroProjectDeck onOpenProject={onOpenProject} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
