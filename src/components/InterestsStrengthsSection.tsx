import { motion } from 'motion/react';
import { INTERESTS, STRENGTHS } from '../data/portfolioData';

export default function InterestsStrengthsSection() {
  return (
    <section
      id="interests"
      className="bg-[#F5E99B] text-[#481016] py-20 sm:py-28 border-t border-[#481016]/15"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Interests */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-semibold tracking-[0.22em] text-[#481016]/80">
                FOCUS AREAS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#481016] sm:text-4xl lg:text-5xl">
                What I Am Passionate About
              </h2>
            </motion.div>

            <div className="mt-10 divide-y divide-[#481016]/20 border-t border-b border-[#481016]/20">
              {INTERESTS.map((interest, idx) => (
                <motion.div
                  key={interest}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                  className="group flex items-baseline justify-between gap-6 py-4 sm:py-5"
                >
                  <span className="font-display text-xl font-semibold tracking-tight text-[#481016] transition-transform duration-200 group-hover:translate-x-2 sm:text-2xl">
                    {interest}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#481016]/75 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Strengths */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="h-full border border-[#481016]/25 bg-[#FFF2BD] p-7 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-[#481016]/80">
                  CORE ATTRIBUTES
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#481016] sm:text-4xl">
                  My Strengths
                </h2>

                <ul className="mt-8 space-y-5">
                  {STRENGTHS.map((strength, idx) => (
                    <motion.li
                      key={strength}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: idx * 0.06 }}
                      className="flex items-center justify-between border-b border-[#481016]/20 pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <span className="font-display text-lg font-semibold text-[#481016] sm:text-xl">
                        {strength}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 bg-[#490A12]"
                      />
                    </motion.li>
                  ))}
                </ul>
              </div>

              <p className="mt-8 border-t border-[#481016]/20 pt-5 text-xs font-normal leading-relaxed text-[#481016]/85">
                Committed to clear communication, steady growth, and thoughtful problem-solving in
                every engineering challenge.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
