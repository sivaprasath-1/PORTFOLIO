import { motion } from 'motion/react';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="bg-[#490A12] text-[#FFF2BD] py-20 sm:py-28 border-t border-[#D9C66A]/20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Row matching reference screenshot's Built Through Experience */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* 2024 Milestone Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 border border-[#D9C66A]/30 bg-[#35070D]/80 p-7 sm:p-8"
          >
            <span className="block text-4xl font-extrabold tracking-tight year-outline tabular-nums sm:text-5xl">
              {JOURNEY_MILESTONES[0].year}
            </span>
            <h3 className="mt-5 font-sans text-sm font-bold uppercase tracking-[0.12em] text-[#F5E99B]">
              {JOURNEY_MILESTONES[0].title}
            </h3>
            <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#FFF2BD]/90 sm:text-base">
              {JOURNEY_MILESTONES[0].description}
            </p>
          </motion.div>

          {/* Right Heading */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-7 lg:pl-8"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D9C66A]">
              MILESTONES &amp; DIRECTION
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5E99B] sm:text-5xl lg:text-6xl">
              Built Through Experience
            </h2>
            <p className="mt-5 max-w-xl text-sm font-normal leading-relaxed text-[#FFF2BD]/90 sm:text-base">
              An evolving engineering path grounded in formal computer science study, hands-on
              building, and a commitment to long-term craft.
            </p>
          </motion.div>
        </div>

        {/* Lower Asymmetric Timeline Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* 2024–2028 Featured Pale-Yellow Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="md:col-span-6 lg:col-span-4 border border-[#D9C66A] bg-[#F5E99B] p-7 sm:p-8 text-[#481016]"
          >
            <span className="block text-3xl font-extrabold tracking-tight year-outline-dark tabular-nums sm:text-4xl">
              {JOURNEY_MILESTONES[1].year}
            </span>
            <h3 className="mt-5 font-sans text-sm font-bold uppercase tracking-[0.12em] text-[#481016]">
              {JOURNEY_MILESTONES[1].title}
            </h3>
            <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#481016]/90 sm:text-base">
              {JOURNEY_MILESTONES[1].description}
            </p>
          </motion.div>

          {/* ONGOING Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
            className="md:col-span-6 lg:col-span-4 border border-[#D9C66A]/30 bg-[#35070D]/85 p-7 sm:p-8"
          >
            <span className="block text-3xl font-extrabold tracking-tight year-outline sm:text-4xl">
              {JOURNEY_MILESTONES[2].year}
            </span>
            <h3 className="mt-5 font-sans text-sm font-bold uppercase tracking-[0.12em] text-[#F5E99B]">
              {JOURNEY_MILESTONES[2].title}
            </h3>
            <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#FFF2BD]/90 sm:text-base">
              {JOURNEY_MILESTONES[2].description}
            </p>
          </motion.div>

          {/* FUTURE Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
            className="md:col-span-12 lg:col-span-4 border border-[#D9C66A]/35 bg-[#35070D] p-7 sm:p-8"
          >
            <span className="block text-3xl font-extrabold tracking-tight year-outline sm:text-4xl">
              {JOURNEY_MILESTONES[3].year}
            </span>
            <h3 className="mt-5 font-sans text-sm font-bold uppercase tracking-[0.12em] text-[#F5E99B]">
              {JOURNEY_MILESTONES[3].title}
            </h3>
            <p className="mt-2.5 text-sm font-normal leading-relaxed text-[#FFF2BD]/90 sm:text-base">
              {JOURNEY_MILESTONES[3].description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
