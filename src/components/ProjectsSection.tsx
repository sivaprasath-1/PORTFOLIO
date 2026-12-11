import { useEffect } from 'react';
import { ArrowUpRight, Binary, Globe, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function ProjectVisualPreview({
  type,
  screenshots,
  title,
}: {
  type: ProjectItem['visualType'];
  screenshots?: string[];
  title: string;
}) {
  if (type === 'kovai' && screenshots && screenshots.length > 0) {
    return (
      <div className="relative flex h-full min-h-[280px] sm:min-h-[340px] w-full flex-col justify-between overflow-hidden bg-[#490A12] p-6 sm:p-8 text-[#FFF2BD] border-b lg:border-b-0 lg:border-r border-[#481016]/20">
        <div className="flex items-center justify-between border-b border-[#D9C66A]/25 pb-3 text-[11px] font-semibold tracking-[0.18em] text-[#D9C66A]">
          <span>COIMBATORE · UNIFIED PLATFORM</span>
          <span>LIVE APPLICATION</span>
        </div>

        <div className="my-6 grid grid-cols-2 gap-4 sm:gap-6 items-center">
          {screenshots.map((src, idx) => (
            <div
              key={src}
              className="relative mx-auto aspect-[9/16] max-h-[260px] w-full overflow-hidden border border-[#D9C66A]/40 bg-[#35070D] shadow-lg"
            >
              <img
                src={src}
                alt={`${title} screenshot ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-[#D9C66A]">
          <span>HOME · JOURNEY PLANNER · LIVE TRANSIT</span>
          <Globe className="h-4 w-4 text-[#F5E99B]" aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (type === 'supermarket') {
    return (
      <div className="relative flex h-64 sm:h-72 w-full flex-col justify-between overflow-hidden border-b border-[#481016]/20 bg-[#490A12] p-6 text-[#FFF2BD]">
        <div className="flex items-center justify-between border-b border-[#D9C66A]/25 pb-3 text-[11px] font-semibold tracking-[0.18em] text-[#D9C66A]">
          <span>APPLICATION ARCHITECTURE</span>
          <span>FULL-STACK WEB</span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-3">
          <div className="border border-[#D9C66A]/35 bg-[#35070D]/85 p-3.5">
            <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#D9C66A]">01</span>
            <span className="mt-2 block text-sm font-bold text-[#F5E99B]">
              Product Catalog
            </span>
            <span className="mt-1 block text-[11px] font-normal text-[#FFF2BD]/80">
              Item &amp; inventory management
            </span>
          </div>

          <div className="border border-[#D9C66A] bg-[#F5E99B] p-3.5 text-[#481016]">
            <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#481016]">02</span>
            <span className="mt-2 block text-sm font-bold">
              User Interface
            </span>
            <span className="mt-1 block text-[11px] font-normal text-[#481016]/85">
              Customer-oriented flow
            </span>
          </div>

          <div className="border border-[#D9C66A]/35 bg-[#35070D]/85 p-3.5">
            <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#D9C66A]">03</span>
            <span className="mt-2 block text-sm font-bold text-[#F5E99B]">
              Backend Sync
            </span>
            <span className="mt-1 block text-[11px] font-normal text-[#FFF2BD]/80">
              Data &amp; service integration
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-[#D9C66A]">
          <span>FRONTEND · BACKEND · DBMS</span>
          <Layers className="h-4 w-4 text-[#F5E99B]" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-64 sm:h-72 w-full flex-col justify-between overflow-hidden border-b border-[#D9C66A]/25 bg-[#35070D] p-6 text-[#FFF2BD]">
      <div className="flex items-center justify-between border-b border-[#D9C66A]/25 pb-3 text-[11px] font-semibold tracking-[0.18em] text-[#D9C66A]">
        <span>ALGORITHMIC PRACTICE</span>
        <span>LEETCODE</span>
      </div>

      <div className="relative my-auto flex items-center justify-center py-2">
        <svg
          aria-hidden="true"
          viewBox="0 0 280 120"
          className="h-28 w-full max-w-[260px]"
          fill="none"
        >
          <line x1="40" y1="90" x2="100" y2="38" stroke="#D9C66A" strokeWidth="1.2" strokeOpacity="0.65" />
          <line x1="100" y1="38" x2="175" y2="75" stroke="#D9C66A" strokeWidth="1.2" strokeOpacity="0.65" />
          <line x1="175" y1="75" x2="240" y2="28" stroke="#F5E99B" strokeWidth="1.4" />
          <line x1="100" y1="38" x2="190" y2="28" stroke="#D9C66A" strokeWidth="0.9" strokeDasharray="3 4" />
          <circle cx="40" cy="90" r="6" fill="#490A12" stroke="#D9C66A" strokeWidth="1.5" />
          <circle cx="100" cy="38" r="7" fill="#F5E99B" />
          <circle cx="175" cy="75" r="6" fill="#490A12" stroke="#D9C66A" strokeWidth="1.5" />
          <circle cx="190" cy="28" r="5" fill="#490A12" stroke="#D9C66A" strokeWidth="1.2" />
          <circle cx="240" cy="28" r="7" fill="#F5E99B" />
        </svg>
      </div>

      <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] text-[#D9C66A]">
        <span>PYTHON · JAVA · C++</span>
        <Binary className="h-4 w-4 text-[#F5E99B]" aria-hidden="true" />
      </div>
    </div>
  );
}

interface ProjectsSectionProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

export default function ProjectsSection({
  selectedProject,
  onSelectProject,
}: ProjectsSectionProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, onSelectProject]);

  return (
    <section
      id="projects"
      className="bg-[#F5E99B] text-[#481016] py-20 sm:py-28 border-t border-[#481016]/15"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#481016]/20 pb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#481016]/80">
              PORTFOLIO SHOWCASE
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#481016] sm:text-5xl">
              Selected Works
            </h2>
          </div>
          <p className="max-w-md text-sm font-normal leading-relaxed text-[#481016]/85 sm:text-base">
            Practical software engineering projects and algorithmic problem-solving practice.
          </p>
        </div>

        {/* Asymmetric Project Grid: Row 1 (7+5), Row 2 (12 cols full showcase for Kovai One) */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {PROJECTS.map((project, idx) => {
            const isPrimary = idx === 0;
            const isWideShowcase = idx === 2;

            if (isWideShowcase) {
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className="group lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 border border-[#481016]/25 bg-[#FFF2BD] text-[#481016] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="lg:col-span-6">
                    <ProjectVisualPreview
                      type={project.visualType}
                      screenshots={project.screenshots}
                      title={project.title}
                    />
                  </div>

                  <div className="lg:col-span-6 flex flex-col justify-between p-7 sm:p-10">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#481016]/80">
                        <span>{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.subtitle.toUpperCase()}</span>
                      </div>

                      <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#481016] sm:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-sm font-normal leading-relaxed text-[#481016]/90 sm:text-base">
                        {project.description}
                      </p>

                      <div className="mt-6 border-t border-[#481016]/20 pt-4 text-xs font-semibold tracking-[0.1em] text-[#481016]">
                        {project.technologies.join(' · ')}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      {project.externalUrl && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-[#D9C66A] bg-[#D9C66A] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#35070D] transition-colors hover:bg-[#490A12] hover:border-[#490A12] hover:text-[#F5E99B] whitespace-nowrap shrink-0"
                        >
                          <span>LIVE DEMO</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-2 border border-[#481016]/40 bg-transparent px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#481016] transition-colors hover:bg-[#F5E99B] whitespace-nowrap shrink-0"
                      >
                        <span>{project.primaryActionLabel.toUpperCase()}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                className={`group flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                  isPrimary
                    ? 'lg:col-span-7 border border-[#481016]/25 bg-[#FFF2BD] text-[#481016]'
                    : 'lg:col-span-5 border border-[#D9C66A]/35 bg-[#490A12] text-[#FFF2BD]'
                }`}
              >
                <div>
                  <ProjectVisualPreview
                    type={project.visualType}
                    screenshots={project.screenshots}
                    title={project.title}
                  />

                  <div className="p-7 sm:p-9">
                    <div
                      className={`flex items-center gap-2 text-xs font-semibold tracking-[0.18em] ${
                        isPrimary ? 'text-[#481016]/80' : 'text-[#D9C66A]'
                      }`}
                    >
                      <span>{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.subtitle.toUpperCase()}</span>
                    </div>

                    <h3
                      className={`mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl ${
                        isPrimary ? 'text-[#481016]' : 'text-[#F5E99B]'
                      }`}
                    >
                      {project.title}
                    </h3>

                    <p
                      className={`mt-4 text-sm font-normal leading-relaxed sm:text-base ${
                        isPrimary ? 'text-[#481016]/90' : 'text-[#FFF2BD]/90'
                      }`}
                    >
                      {project.description}
                    </p>

                    <div
                      className={`mt-6 border-t pt-4 text-xs font-semibold tracking-[0.1em] ${
                        isPrimary
                          ? 'border-[#481016]/20 text-[#481016]'
                          : 'border-[#D9C66A]/25 text-[#D9C66A]'
                      }`}
                    >
                      {project.technologies.join(' · ')}
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center gap-3 px-7 pb-7 sm:px-9 sm:pb-9">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 border border-[#D9C66A] bg-[#D9C66A] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#35070D] transition-colors hover:bg-[#490A12] hover:border-[#490A12] hover:text-[#F5E99B] whitespace-nowrap shrink-0"
                  >
                    <span>{project.primaryActionLabel.toUpperCase()}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.externalUrl && project.externalActionLabel && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#F5E99B] bg-transparent px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#F5E99B] transition-colors hover:bg-[#35070D] whitespace-nowrap shrink-0"
                    >
                      <span>{project.externalActionLabel.toUpperCase()}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onSelectProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#35070D]/85 p-4 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D9C66A]/50 bg-[#FFF2BD] text-[#481016] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#D9C66A]/30 bg-[#490A12] px-6 py-5 text-[#F5E99B] sm:px-8">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D9C66A]">
                    {selectedProject.index} · {selectedProject.subtitle.toUpperCase()}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold tracking-tight sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#D9C66A]/45 text-[#F5E99B] transition-colors hover:bg-[#35070D] shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
                  <div className="mb-6 grid grid-cols-2 gap-4 border border-[#481016]/20 bg-[#490A12] p-4">
                    {selectedProject.screenshots.map((src, idx) => (
                      <div
                        key={src}
                        className="relative mx-auto aspect-[9/16] max-h-60 w-full overflow-hidden border border-[#D9C66A]/35 bg-[#35070D]"
                      >
                        <img
                          src={src}
                          alt={`${selectedProject.title} screen ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-base font-normal leading-relaxed text-[#481016]">
                  {selectedProject.description}
                </p>

                <div className="mt-6 border-t border-[#481016]/15 pt-5">
                  <h4 className="text-xs font-bold tracking-[0.18em] text-[#481016] uppercase">
                    KEY FOCUS &amp; IMPLEMENTATION
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm font-normal leading-relaxed text-[#481016]/90">
                    {selectedProject.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 bg-[#481016] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#481016]/15 pt-5">
                  <h4 className="text-xs font-bold tracking-[0.18em] text-[#481016] uppercase">
                    TECHNOLOGIES &amp; CONCEPTS
                  </h4>
                  <p className="mt-2 text-sm font-semibold text-[#481016]">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#481016]/15 pt-5">
                  {selectedProject.externalUrl && selectedProject.externalActionLabel && (
                    <a
                      href={selectedProject.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#D9C66A] bg-[#D9C66A] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#35070D] transition-colors hover:bg-[#490A12] hover:border-[#490A12] hover:text-[#F5E99B]"
                    >
                      <span>{selectedProject.externalActionLabel.toUpperCase()}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(null)}
                    className="border border-[#481016]/35 px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-[#481016] transition-colors hover:bg-[#F5E99B]"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
