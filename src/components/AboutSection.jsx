import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import SageButton from './SageButton'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative swiss-grid-dark text-[#f4f4f2] border-b border-white/10 overflow-hidden"
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
        {/* Corner editorial crosshair accents */}
        <span className="crosshair text-white/25 absolute top-8 left-4 sm:left-8 lg:left-12" aria-hidden="true" />
        <span className="crosshair text-white/25 absolute top-8 right-4 sm:right-8 lg:right-12" aria-hidden="true" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start pt-4">
          {/* Left column: bracketed label + condensed display headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#c5d6ba] font-medium mb-6 flex items-center gap-2.5"
            >
              <span>[ about ]</span>
              <span className="h-px w-10 bg-white/20 inline-block" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="font-display uppercase text-[#f4f4f2] leading-[0.94] tracking-[-0.01em] text-[clamp(2.4rem,5.4vw,4.7rem)] max-w-[18ch]"
            >
              TURNING DATA INTO INSIGHTS AND BUILDING{' '}
              <span className="text-[#c5d6ba]">PRACTICAL PYTHON</span> &amp;
              AI/ML SOLUTIONS.
            </motion.h2>
          </div>

          {/* Right column: concise bio + sage-green [ GITHUB ] button */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:pt-12 flex flex-col items-start gap-6"
          >
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#f4f4f2]/80 font-light">
              I&apos;m an 8th-semester B.Tech Artificial Intelligence &amp; Data Science
              student at Mother Teresa College of Engineering and Technology
              (graduating 2027), based in Trichy, Tamil Nadu. I enjoy turning
              messy datasets and engineering problems into clean, maintainable
              Python software and practical ML workflows.
            </p>

            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#f4f4f2]/75 font-light">
              Through my Python &amp; AI/ML virtual internship at{' '}
              <span className="text-[#f4f4f2] font-medium">CodeAlpha</span> (building
              functional applications from scratch and documenting them on GitHub)
              and hands-on cloud and data labs with{' '}
              <span className="text-[#f4f4f2] font-medium">Google Skills</span> and{' '}
              <span className="text-[#f4f4f2] font-medium">NPTEL</span>, I focus on
              strong fundamentals, debugging discipline, and shipping real work.
            </p>

            <div className="pt-2">
              <SageButton
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-[#c5d6ba]"
              >
                <span>[ GITHUB ]</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </SageButton>
            </div>

            {/* Subtle structured metadata strip */}
            <div className="w-full pt-8 mt-4 border-t border-white/12 grid grid-cols-2 gap-6 text-[11px] uppercase tracking-[0.14em]">
              <div>
                <div className="text-white/40 mb-1.5">Education</div>
                <div className="text-[#f4f4f2]/90 font-medium leading-snug">
                  B.Tech AI &amp; DS · Sem 08
                </div>
              </div>
              <div>
                <div className="text-white/40 mb-1.5">Location</div>
                <div className="text-[#f4f4f2]/90 font-medium leading-snug">
                  Trichy, India
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
