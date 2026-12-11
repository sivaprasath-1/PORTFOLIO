import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Github, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const resolvedSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const resolvedBody = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
      resolvedSubject,
    )}&body=${encodeURIComponent(resolvedBody)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="bg-[#650D16] text-[#FFF2BD] py-20 sm:py-28 border-t border-[#D9C66A]/20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Columns: Bold Editorial Headline + Contact Info + Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.24em] text-[#D9C66A]">
              GET IN TOUCH
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.0] tracking-tight text-[#F5E99B] sm:text-6xl">
              <span className="block">Let&apos;s create</span>
              <span className="block">something great</span>
              <span className="block">together.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base font-normal leading-relaxed text-[#FFF2BD]/90 sm:text-lg">
              Have an idea, opportunity or project in mind? I&apos;d love to connect and explore
              possibilities.
            </p>

            {/* Primary Contact Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-2 border border-[#D9C66A] bg-[#D9C66A] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#35070D] transition-colors hover:bg-[#F5E99B] hover:border-[#F5E99B] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>SEND AN EMAIL</span>
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F5E99B] bg-transparent px-5 py-3.5 text-xs font-bold tracking-[0.14em] text-[#F5E99B] transition-colors hover:bg-[#490A12] whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>VISIT GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F5E99B] bg-transparent px-5 py-3.5 text-xs font-bold tracking-[0.14em] text-[#F5E99B] transition-colors hover:bg-[#490A12] whitespace-nowrap shrink-0"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>VIEW LEETCODE</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Structured Contact Details Directory */}
            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[#D9C66A]/25 pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#D9C66A]">NAME</dt>
                <dd className="mt-1.5 text-lg font-bold text-[#FFF2BD]">
                  {PROFILE.contact.name}
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#D9C66A]">
                  LOCATION
                </dt>
                <dd className="mt-1.5 inline-flex items-center gap-2 text-base font-normal text-[#FFF2BD]">
                  <MapPin className="h-4 w-4 text-[#D9C66A] shrink-0" aria-hidden="true" />
                  <span>{PROFILE.contact.location}</span>
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#D9C66A]">EMAIL</dt>
                <dd className="mt-1.5 flex items-center gap-2.5">
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="text-base font-semibold text-[#F5E99B] underline decoration-[#D9C66A]/45 underline-offset-4 transition-colors hover:text-[#FFF2BD] break-all"
                  >
                    {PROFILE.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#D9C66A]/40 text-[#D9C66A] transition-colors hover:border-[#F5E99B] hover:text-[#F5E99B] shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#F5E99B]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#D9C66A]">PHONE</dt>
                <dd className="mt-1.5">
                  <a
                    href={PROFILE.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-base font-semibold text-[#F5E99B] tabular-nums transition-colors hover:text-[#FFF2BD]"
                  >
                    <Phone className="h-4 w-4 text-[#D9C66A] shrink-0" aria-hidden="true" />
                    <span>{PROFILE.contact.phoneDisplay}</span>
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#D9C66A]">GITHUB</dt>
                <dd className="mt-1.5">
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-normal text-[#FFF2BD]/90 underline decoration-[#D9C66A]/35 underline-offset-4 transition-colors hover:text-[#F5E99B] break-all"
                  >
                    github.com/sivaprasath-1
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-semibold tracking-[0.2em] text-[#D9C66A]">
                  LEETCODE
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={PROFILE.contact.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-normal text-[#FFF2BD]/90 underline decoration-[#D9C66A]/35 underline-offset-4 transition-colors hover:text-[#F5E99B] break-all"
                  >
                    leetcode.com/u/sivaprasath2904
                  </a>
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right 5 Columns: Direct Email Composer Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="lg:col-span-5 border border-[#D9C66A]/30 bg-[#490A12] p-7 sm:p-9"
          >
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5E99B]">
              Start a Conversation
            </h3>
            <p className="mt-2 text-xs font-normal leading-relaxed text-[#FFF2BD]/85 sm:text-sm">
              Draft your note below to open directly in your email application addressed to{' '}
              <span className="font-semibold text-[#F5E99B]">{PROFILE.contact.email}</span>.
            </p>

            <form onSubmit={handleComposeSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#D9C66A]"
                >
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 w-full border-b border-[#D9C66A]/40 bg-transparent py-2.5 text-sm font-normal text-[#FFF2BD] placeholder:text-[#FFF2BD]/45 focus:border-[#F5E99B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#D9C66A]"
                >
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project, internship, or collaboration"
                  className="mt-2 w-full border-b border-[#D9C66A]/40 bg-transparent py-2.5 text-sm font-normal text-[#FFF2BD] placeholder:text-[#FFF2BD]/45 focus:border-[#F5E99B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold tracking-[0.18em] text-[#D9C66A]"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief note about your idea or opportunity..."
                  className="mt-2 w-full resize-none border-b border-[#D9C66A]/40 bg-transparent py-2.5 text-sm font-normal text-[#FFF2BD] placeholder:text-[#FFF2BD]/45 focus:border-[#F5E99B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#D9C66A] bg-[#D9C66A] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#35070D] transition-colors hover:bg-[#F5E99B] hover:border-[#F5E99B]"
              >
                <span>OPEN IN EMAIL APP</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
