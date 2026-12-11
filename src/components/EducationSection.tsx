import { GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="bg-[#F5E99B] text-[#481016] py-20 sm:py-28 border-t border-[#481016]/15"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#481016]/20 pb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#481016]/80">
              ACADEMIC BACKGROUND
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#481016] sm:text-5xl">
              Education
            </h2>
          </div>
          <p className="max-w-md text-sm font-normal leading-relaxed text-[#481016]/85 sm:text-base">
            Building strong engineering fundamentals in Computer Science while progressing through
            structured academic milestones.
          </p>
        </div>

        {/* Vertical Connecting Timeline */}
        <div className="relative mt-14 pl-8 sm:pl-12">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] sm:left-[15px] w-[1.5px] bg-[#481016]/30"
          />

          <div className="space-y-12">
            {EDUCATION_TIMELINE.map((item, idx) => (
              <motion.article
                key={item.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Node Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-12 top-1.5 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center border border-[#481016] bg-[#F5E99B] text-[10px] sm:text-xs font-bold text-[#481016] tabular-nums"
                >
                  {item.index}
                </span>

                <div className="grid grid-cols-1 gap-6 border border-[#481016]/25 bg-[#FFF2BD] p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
                  {/* Left: Institution & Qualification */}
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.18em] text-[#481016]">
                      <span>
                        {item.index} — {item.label}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#481016] sm:text-3xl">
                      {item.institution}
                    </h3>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[#481016]/15 pt-5">
                      <div>
                        <span className="block text-[11px] font-semibold tracking-[0.18em] text-[#481016]/70 uppercase">
                          {item.qualificationLabel}
                        </span>
                        <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#481016] sm:text-base">
                          <GraduationCap className="h-4 w-4 text-[#481016] shrink-0" aria-hidden="true" />
                          <span>{item.qualification}</span>
                        </span>
                      </div>

                      <div>
                        <span className="block text-[11px] font-semibold tracking-[0.18em] text-[#481016]/70 uppercase">
                          Location
                        </span>
                        <span className="mt-1 inline-flex items-center gap-2 text-sm font-normal text-[#481016]/90 sm:text-base">
                          <MapPin className="h-4 w-4 text-[#481016] shrink-0" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Year & Highlight Block */}
                  <div className="lg:col-span-4 flex flex-row lg:flex-col justify-between items-start lg:items-end gap-4 border-t border-[#481016]/15 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    <div className="lg:text-right">
                      <span className="block text-[11px] font-semibold tracking-[0.18em] text-[#481016]/75 uppercase">
                        {item.periodLabel}
                      </span>
                      <span className="mt-1 block text-xl font-bold text-[#481016] tabular-nums sm:text-2xl">
                        {item.period}
                      </span>
                    </div>

                    <div className="border border-[#D9C66A]/40 bg-[#490A12] px-5 py-3 text-[#F5E99B] lg:text-right">
                      <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#D9C66A] uppercase">
                        {item.highlightLabel}
                      </span>
                      <span
                        className={`mt-0.5 block font-extrabold tabular-nums ${
                          item.highlightValue === '83%'
                            ? 'text-3xl sm:text-4xl text-[#F5E99B]'
                            : 'text-sm sm:text-base tracking-wide text-[#FFF2BD]'
                        }`}
                      >
                        {item.highlightValue}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
