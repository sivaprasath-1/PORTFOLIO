import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Binary, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface HeroProjectDeckProps {
  onOpenProject: (project: ProjectItem) => void;
}

function DeckMiniVisual({
  type,
  screenshots,
}: {
  type: ProjectItem['visualType'];
  screenshots?: string[];
}) {
  if (type === 'kovai' && screenshots && screenshots.length > 0) {
    return (
      <div className="border border-[#D9C66A]/25 bg-[#35070D] p-3.5">
        <div className="flex items-center justify-between border-b border-[#D9C66A]/20 pb-2 text-[10px] font-semibold tracking-[0.18em] text-[#D9C66A]">
          <span>KOVAI ONE · CITY MOBILITY</span>
          <span>LIVE WEB APP</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          {screenshots.map((src, idx) => (
            <div
              key={src}
              className="relative aspect-[9/14] max-h-36 w-full overflow-hidden border border-[#D9C66A]/30 bg-[#490A12]"
            >
              <img
                src={src}
                alt={`Kovai One application screen ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (type === 'supermarket') {
    return (
      <div className="border border-[#D9C66A]/25 bg-[#35070D] p-4">
        <div className="flex items-center justify-between border-b border-[#D9C66A]/20 pb-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#D9C66A]">
          <span>SUPERMARKET APPLICATION</span>
          <span>FULL-STACK</span>
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          <div className="border border-[#D9C66A]/25 bg-[#490A12] p-2.5">
            <span className="block text-[9px] font-semibold tracking-[0.16em] text-[#D9C66A]">
              01
            </span>
            <span className="mt-1 block text-xs font-bold text-[#F5E99B]">Products</span>
            <span className="mt-0.5 block text-[10px] leading-tight text-[#FFF2BD]/75">
              Catalog &amp; stock
            </span>
          </div>

          <div className="border border-[#D9C66A] bg-[#F5E99B] p-2.5 text-[#481016]">
            <span className="block text-[9px] font-semibold tracking-[0.16em] text-[#481016]">
              02
            </span>
            <span className="mt-1 block text-xs font-bold">Storefront</span>
            <span className="mt-0.5 block text-[10px] leading-tight text-[#481016]/80">
              User workflow
            </span>
          </div>

          <div className="border border-[#D9C66A]/25 bg-[#490A12] p-2.5">
            <span className="block text-[9px] font-semibold tracking-[0.16em] text-[#D9C66A]">
              03
            </span>
            <span className="mt-1 block text-xs font-bold text-[#F5E99B]">Backend</span>
            <span className="mt-0.5 block text-[10px] leading-tight text-[#FFF2BD]/75">
              Data integration
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] text-[#D9C66A]/85">
          <span>FRONTEND · BACKEND · DBMS</span>
          <Layers className="h-3.5 w-3.5 text-[#F5E99B]" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div className="border border-[#D9C66A]/25 bg-[#35070D] p-4">
      <div className="flex items-center justify-between border-b border-[#D9C66A]/20 pb-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#D9C66A]">
        <span>ALGORITHMIC PRACTICE</span>
        <span>LEETCODE</span>
      </div>

      <div className="my-2 flex items-center justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 280 96"
          className="h-20 w-full max-w-[240px]"
          fill="none"
        >
          <line x1="36" y1="74" x2="96" y2="28" stroke="#D9C66A" strokeWidth="1.2" strokeOpacity="0.65" />
          <line x1="96" y1="28" x2="174" y2="62" stroke="#D9C66A" strokeWidth="1.2" strokeOpacity="0.65" />
          <line x1="174" y1="62" x2="242" y2="22" stroke="#F5E99B" strokeWidth="1.5" />
          <line x1="96" y1="28" x2="188" y2="22" stroke="#D9C66A" strokeWidth="0.9" strokeDasharray="3 4" />
          <circle cx="36" cy="74" r="5" fill="#490A12" stroke="#D9C66A" strokeWidth="1.5" />
          <circle cx="96" cy="28" r="6" fill="#F5E99B" />
          <circle cx="174" cy="62" r="5" fill="#490A12" stroke="#D9C66A" strokeWidth="1.5" />
          <circle cx="188" cy="22" r="4.5" fill="#490A12" stroke="#D9C66A" strokeWidth="1.2" />
          <circle cx="242" cy="22" r="6" fill="#F5E99B" />
        </svg>
      </div>

      <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] text-[#D9C66A]/85">
        <span>PYTHON · JAVA · C++</span>
        <Binary className="h-3.5 w-3.5 text-[#F5E99B]" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function HeroProjectDeck({ onOpenProject }: HeroProjectDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const total = PROJECTS.length;
  const activeProject = PROJECTS[activeIndex];

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative mx-auto w-full max-w-[490px] py-3 sm:py-4 lg:ml-auto lg:mr-0"
    >
      {/* Back Layered Deck Cards for Stacked Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-1 bottom-5 translate-x-3 translate-y-3 rotate-[2.5deg] border border-[#D9C66A]/20 bg-[#35070D]/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1.5 top-2 bottom-4 translate-x-1.5 translate-y-1.5 rotate-[1.2deg] border border-[#D9C66A]/30 bg-[#35070D]/90"
      />

      {/* Active Foreground Animated Card */}
      <div className="relative overflow-hidden border border-[#D9C66A]/45 bg-[#490A12] shadow-2xl">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeProject.id}
            custom={direction}
            initial={{
              opacity: 0,
              x: direction > 0 ? 36 : -36,
              rotate: direction > 0 ? 1.5 : -1.5,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              x: 0,
              rotate: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              x: direction > 0 ? -36 : 36,
              rotate: direction > 0 ? -1.5 : 1.5,
              scale: 0.97,
            }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 sm:p-7"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D9C66A] tabular-nums">
                FEATURED PROJECT · 0{activeIndex + 1} / 0{total}
              </span>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#FFF2BD]/65">
                {activeProject.subtitle.toUpperCase()}
              </span>
            </div>

            {/* Project Title */}
            <h3 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-[#F5E99B]">
              {activeProject.title}
            </h3>

            {/* Architectural Mini Visual */}
            <div className="mt-4">
              <DeckMiniVisual
                type={activeProject.visualType}
                screenshots={activeProject.screenshots}
              />
            </div>

            {/* Description */}
            <p className="mt-4 text-sm font-normal leading-relaxed text-[#FFF2BD]/90">
              {activeProject.description}
            </p>

            {/* Tech Line */}
            <p className="mt-4 border-t border-[#D9C66A]/20 pt-3 text-xs font-semibold tracking-[0.06em] text-[#D9C66A]">
              Tech · {activeProject.technologies.join(' · ')}
            </p>

            {/* Card Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenProject(activeProject)}
                className="inline-flex items-center gap-1.5 border border-[#F5E99B]/55 bg-transparent px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#F5E99B] transition-colors hover:bg-[#35070D]"
              >
                <span>{activeProject.primaryActionLabel.toUpperCase()}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {activeProject.externalUrl && activeProject.externalActionLabel && (
                <a
                  href={activeProject.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D9C66A]/45 bg-transparent px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#D9C66A] transition-colors hover:border-[#F5E99B] hover:text-[#F5E99B]"
                >
                  <span>{activeProject.externalActionLabel.toUpperCase()}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Deck Navigation Footer */}
        <div className="flex items-center justify-between border-t border-[#D9C66A]/20 bg-[#35070D]/65 px-6 py-3.5 sm:px-7">
          <div className="flex items-center gap-2" role="tablist" aria-label="Featured projects">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${project.title}`}
                  onClick={() => handleSelect(idx)}
                  className={`h-2 transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#D9C66A]'
                      : 'w-2.5 bg-[#D9C66A]/35 hover:bg-[#F5E99B]/70'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="group inline-flex items-center gap-2 border border-[#D9C66A] bg-[#D9C66A] px-4 py-2 text-xs font-bold tracking-[0.12em] text-[#35070D] transition-colors hover:bg-[#F5E99B] hover:border-[#F5E99B] whitespace-nowrap shrink-0"
          >
            <span>NEXT PROJECT</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
