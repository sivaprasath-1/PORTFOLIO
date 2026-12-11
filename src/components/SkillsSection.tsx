import {
  Binary,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Monitor,
  Network,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

function renderSkillIcon(iconKey: SkillCategory['items'][number]['iconKey']) {
  const iconClass = 'h-4 w-4 text-[#D9C66A] shrink-0 transition-transform duration-200 group-hover:scale-110';
  switch (iconKey) {
    case 'python':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'java':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'cpp':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'html':
      return <FileCode2 className={iconClass} aria-hidden="true" />;
    case 'css':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'js':
      return <Braces className={iconClass} aria-hidden="true" />;
    case 'dsa':
      return <Binary className={iconClass} aria-hidden="true" />;
    case 'dbms':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'os':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'cn':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'github':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'vscode':
      return <Monitor className={iconClass} aria-hidden="true" />;
    case 'antigravity':
      return <Sparkles className={iconClass} aria-hidden="true" />;
  }
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#650D16] text-[#FFF2BD] py-20 sm:py-28 border-t border-[#D9C66A]/20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end border-b border-[#D9C66A]/25 pb-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D9C66A]">
              CAPABILITIES &amp; FOUNDATIONS
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5E99B] sm:text-5xl">
              My Technical Toolkit
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm font-normal leading-relaxed text-[#FFF2BD]/90 sm:text-base">
            Core programming languages, web technologies, computer science fundamentals, and
            everyday development environments.
          </p>
        </div>

        {/* 2x2 Editorial Category Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
              className="border border-[#D9C66A]/30 bg-[#490A12] p-7 sm:p-9"
            >
              <div className="flex items-center justify-between border-b border-[#D9C66A]/25 pb-4">
                <h3 className="font-sans text-sm font-bold uppercase tracking-[0.12em] text-[#F5E99B] sm:text-base">
                  {category.title}
                </h3>
                <span className="text-xs font-semibold tracking-[0.2em] text-[#D9C66A] tabular-nums">
                  {category.index}
                </span>
              </div>

              <ul className="mt-6 divide-y divide-[#D9C66A]/15">
                {category.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="group flex items-center justify-between py-3.5 transition-colors hover:text-[#F5E99B]"
                  >
                    <div className="flex items-center gap-3.5">
                      {renderSkillIcon(skill.iconKey)}
                      <span className="text-sm font-normal tracking-wide text-[#FFF2BD] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F5E99B] sm:text-base">
                        {skill.name}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-[#D9C66A]/45 transition-colors group-hover:bg-[#F5E99B]"
                    />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
