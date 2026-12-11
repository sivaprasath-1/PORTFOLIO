import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#F5E99B] text-[#481016] py-20 sm:py-28 border-t border-[#481016]/12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Row: Bold Editorial Heading + Lead Statement */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#481016] sm:text-5xl lg:text-6xl">
              About Me
            </h2>
            <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#481016]/80">
              COMPUTER SCIENCE &amp; ENGINEERING
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="text-lg font-normal leading-relaxed text-[#481016] sm:text-xl">
              {PROFILE.aboutDescription}
            </p>
          </motion.div>
        </div>

        {/* Asymmetric Staggered Editorial Grid */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left-Center: Numbered Editorial Blocks 01 & 02 */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-10 sm:grid-cols-2">
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#481016]/25 pt-6"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-[#481016] tabular-nums">
                {PROFILE.aboutPillars[0].index}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#481016]">
                {PROFILE.aboutPillars[0].title}
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-[#481016]/90 sm:text-base">
                {PROFILE.aboutPillars[0].body}
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="border-t border-[#481016]/25 pt-6 sm:mt-10"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-[#481016] tabular-nums">
                {PROFILE.aboutPillars[1].index}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#481016]">
                {PROFILE.aboutPillars[1].title}
              </h3>
              <p className="mt-3 text-sm font-normal leading-relaxed text-[#481016]/90 sm:text-base">
                {PROFILE.aboutPillars[1].body}
              </p>
            </motion.article>

            {/* Dark Burgundy Editorial Anchor Block */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
              className="sm:col-span-2 border border-[#D9C66A]/35 bg-[#490A12] p-8 sm:p-10 text-[#FFF2BD]"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#D9C66A]">
                    DISCIPLINE &amp; MINDSET
                  </span>
                  <p className="mt-3 text-2xl font-bold leading-snug text-[#F5E99B] sm:text-3xl max-w-lg">
                    Continuous learning through code, systems, and real-world software craft.
                  </p>
                </div>
                <a
                  href="#skills"
                  className="inline-flex items-center gap-2 border border-[#F5E99B] bg-transparent px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#F5E99B] transition-colors hover:bg-[#D9C66A] hover:border-[#D9C66A] hover:text-[#35070D] whitespace-nowrap shrink-0 self-start sm:self-end"
                >
                  <span>VIEW TOOLKIT</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: What Drives Me? Callout */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
            className="lg:col-span-5 flex flex-col justify-between border border-[#481016]/25 bg-[#FFF2BD] p-8 sm:p-10"
          >
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#481016] tabular-nums">
                {PROFILE.aboutPillars[2].index}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#481016] sm:text-3xl">
                What Drives Me?
              </h3>
              <p className="mt-5 text-xl font-bold leading-snug text-[#481016] sm:text-2xl">
                &ldquo;{PROFILE.aboutPillars[2].body}&rdquo;
              </p>
              <p className="mt-6 text-sm font-normal leading-relaxed text-[#481016]/85 sm:text-base">
                I approach software engineering with curiosity and discipline—breaking down complex
                problems, understanding core computer science fundamentals, and turning concepts into
                clean, reliable web applications.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#481016]/20 flex items-center justify-between gap-4">
              <div className="text-xs font-semibold tracking-[0.14em] text-[#481016]/80">
                COIMBATORE · TAMIL NADU
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#D9C66A] bg-[#D9C66A] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#35070D] transition-colors hover:bg-[#490A12] hover:border-[#490A12] hover:text-[#F5E99B] whitespace-nowrap shrink-0"
              >
                <span>GET TO KNOW ME</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
