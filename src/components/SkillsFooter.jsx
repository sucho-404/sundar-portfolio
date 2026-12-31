import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Copy, Check, ArrowUp } from 'lucide-react'
import { CORE_STACK, CERTIFICATIONS, PROFILE } from '../data/portfolioData'
import SageButton from './SageButton'

export default function SkillsFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback for older clipboard permissions
      const input = document.createElement('input')
      input.value = PROFILE.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    }
  }

  return (
    <footer
      id="skills"
      className="relative swiss-grid-dark text-[#f4f4f2] overflow-hidden"
    >
      {/* Main Skills & Credentials Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-20 sm:pt-28 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: bracketed tag + large uppercase condensed statement */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#c5d6ba] font-medium mb-6 flex items-center gap-2.5"
            >
              <span>[ skills &amp; credentials ]</span>
              <span className="h-px w-10 bg-white/20 inline-block" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="font-display uppercase text-[#f4f4f2] leading-[0.92] tracking-[-0.01em] text-[clamp(2.4rem,5.2vw,4.6rem)] max-w-[15ch]"
            >
              BUILT ON STRONG FUNDAMENTALS, CLOUD LABS &amp;{' '}
              <span className="text-[#c5d6ba]">CLEAN CODE.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="mt-8"
            >
              <SageButton
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-[#c5d6ba]"
              >
                <span>[ VIEW GITHUB ]</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </SageButton>
            </motion.div>
          </div>

          {/* Right: Core Stack & Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-10"
          >
            {/* Core Stack */}
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/45 mb-4">
                Core Stack
              </div>
              <div className="flex flex-wrap gap-2.5">
                {CORE_STACK.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 border border-white/15 bg-white/[0.03] hover:border-[#c5d6ba] hover:text-[#c5d6ba] transition-colors text-[12px] uppercase tracking-[0.12em] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications list */}
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/45 mb-4">
                Certifications &amp; Training
              </div>
              <ul className="divide-y divide-white/12 border-t border-b border-white/12">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.name}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <span className="font-medium text-[13px] uppercase tracking-[0.12em] text-[#f4f4f2] flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c5d6ba]" />
                      {cert.name}
                    </span>
                    <span className="text-[12px] sm:text-[13px] text-white/60 sm:text-right pl-4 sm:pl-0">
                      {cert.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Contact Bar with One-Click Email Copy */}
      <div
        id="contact"
        className="border-t border-white/15 bg-[#151515]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#c5d6ba]">
              [ direct contact ]
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-display uppercase tracking-tight text-[clamp(1.25rem,3.2vw,2.5rem)] text-[#f4f4f2] hover:text-[#c5d6ba] transition-colors break-all"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className="inline-flex items-center gap-2 bg-[#c5d6ba] hover:bg-[#b5caa7] text-[#1c1c1c] border border-[#c5d6ba] px-5 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  <span>[ COPIED ]</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>[ COPY EMAIL ]</span>
                </>
              )}
            </motion.button>

            <motion.a
              href="#top"
              whileTap={{ scale: 0.96 }}
              aria-label="Back to top"
              className="inline-flex items-center justify-center w-11 h-11 border border-white/20 hover:border-[#c5d6ba] hover:text-[#c5d6ba] text-[#f4f4f2] transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="border-t border-white/10 bg-[#121212]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-white/40">
          <span>© 2026 {PROFILE.fullName}</span>
          <span>{PROFILE.tagline}</span>
        </div>
      </div>
    </footer>
  )
}
