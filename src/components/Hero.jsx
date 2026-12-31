import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'
import InfiniteMarquee from './InfiniteMarquee'
import SageButton from './SageButton'

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Subtle scroll-linked parallax for split typography and portrait
  const leftTextX = useTransform(scrollYProgress, [0, 1], ['0%', '-5%'])
  const rightTextX = useTransform(scrollYProgress, [0, 1], ['0%', '5%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '7%'])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.97])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative swiss-grid-light border-b border-[#1c1c1c] overflow-hidden min-h-[calc(100svh-3.5rem)] flex flex-col justify-between"
    >
      {/* Top Swiss registration strip */}
      <div className="relative z-30 flex items-center justify-between px-4 sm:px-8 lg:px-10 pt-4 sm:pt-5 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#1c1c1c]/75 font-medium">
        <span className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1c1c1c]" />
          <span>[ PORTFOLIO // 01 ]</span>
        </span>
        <span className="hidden md:flex items-center gap-3 text-[#1c1c1c]/55">
          <span className="crosshair text-[#1c1c1c]/40" aria-hidden="true" />
          <span>10.7905° N, 78.7047° E · TRICHY, INDIA</span>
          <span className="crosshair text-[#1c1c1c]/40" aria-hidden="true" />
        </span>
        <span className="flex items-center gap-2">
          <span className="hidden sm:inline px-2 py-0.5 bg-[#c5d6ba]/70 border border-[#1c1c1c]/30 text-[#1c1c1c] text-[10px]">
            AVAILABLE 2027
          </span>
          <span>ED. 2026</span>
        </span>
      </div>

      {/* Subtle architectural hairline crossing horizontally behind hero center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[47%] h-px bg-[#1c1c1c]/12 z-0"
      />

      {/* Soft editorial studio disc behind centered portrait (no box border) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[72px] -translate-x-1/2 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] lg:w-[520px] lg:h-[520px] rounded-full bg-[radial-gradient(circle,rgba(197,214,186,0.28)_0%,rgba(224,226,220,0.22)_46%,rgba(244,244,242,0)_74%)] z-0"
      />

      {/* Vertical Swiss edge metadata rails hugging outer margins (desktop) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex pointer-events-none absolute left-3 top-[22%] -translate-y-1/2 z-20 items-center gap-3 text-[9px] uppercase tracking-[0.24em] text-[#1c1c1c]/40 font-medium whitespace-nowrap [writing-mode:vertical-rl] rotate-180"
      >
        <span>B.TECH AI &amp; DS</span>
        <span className="h-6 w-px bg-[#1c1c1c]/25" />
        <span>SEM 08</span>
      </div>
      <div
        aria-hidden="true"
        className="hidden xl:flex pointer-events-none absolute right-3 top-[22%] -translate-y-1/2 z-20 items-center gap-3 text-[9px] uppercase tracking-[0.24em] text-[#1c1c1c]/40 font-medium whitespace-nowrap [writing-mode:vertical-rl]"
      >
        <span>INDEX 01–05</span>
        <span className="h-6 w-px bg-[#1c1c1c]/25" />
        <span>SWISS GRID</span>
      </div>

      {/* Infinite Background Marquee behind split hero */}
      <div className="absolute inset-x-0 top-[52%] -translate-y-1/2 z-0">
        <InfiniteMarquee
          text="SUNDARA CHOLIESWARAN // AI & DATA SCIENCE"
          variant="light"
          duration={36}
        />
      </div>

      {/* Center Stage: Unobstructed Split Display Typography + Optically Centered Portrait */}
      <div className="relative flex-1 flex flex-col sm:flex-row items-center sm:items-end justify-end sm:justify-center pt-6 sm:pt-10">
        {/* Mobile stacked title cleanly ABOVE portrait so every letter is readable */}
        <div className="sm:hidden relative z-30 flex flex-col items-center text-center px-4 mb-2 select-none">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-display uppercase text-[#1c1c1c] leading-[0.88] tracking-[-0.02em] text-[clamp(3.2rem,14vw,4.5rem)]"
          >
            {PROFILE.firstName}
          </motion.h1>
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display uppercase text-[#1c1c1c] leading-[0.88] tracking-[-0.02em] text-[clamp(2.4rem,10.8vw,3.6rem)]"
          >
            {PROFILE.lastName}
          </motion.span>
        </div>

        {/* Desktop / Tablet Split Display Heading flanking portrait with zero collision on "CHO" */}
        <div className="hidden sm:flex absolute inset-x-0 top-[46%] md:top-[48%] -translate-y-1/2 z-30 px-6 md:px-9 lg:px-12 items-baseline justify-between pointer-events-none select-none">
          {/* Left Word: SUNDARA */}
          <motion.div
            style={{ x: leftTextX }}
            initial={{ x: '16%', opacity: 0 }}
            animate={{ x: '0%', opacity: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="relative flex flex-col items-start shrink-0"
          >
            <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.22em] text-[#1c1c1c]/55 font-semibold mb-2 flex items-center gap-2">
              <span className="w-4 h-px bg-[#1c1c1c]/45" />
              01 · FULL NAME
            </span>
            <h1 className="font-display uppercase text-[#1c1c1c] leading-[0.85] tracking-[-0.02em] text-[clamp(3rem,7.2vw,8rem)] whitespace-nowrap">
              {PROFILE.firstName}
            </h1>
            <span className="mt-2.5 text-[10px] uppercase tracking-[0.18em] text-[#1c1c1c]/45 font-medium hidden lg:block">
              PYTHON · ML · DATA
            </span>
          </motion.div>

          {/* Right Word: CHOLIESWARAN (100% clear, including "CHO") */}
          <motion.div
            style={{ x: rightTextX }}
            initial={{ x: '-14%', opacity: 0 }}
            animate={{ x: '0%', opacity: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
            className="relative flex flex-col items-end shrink-0"
          >
            <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.22em] text-[#1c1c1c]/55 font-semibold mb-2 flex items-center gap-2">
              AI &amp; DATA SCIENCE · 02
              <span className="w-4 h-px bg-[#1c1c1c]/45" />
            </span>
            <span
              aria-hidden="false"
              className="block font-display uppercase text-[#1c1c1c] leading-[0.85] tracking-[-0.02em] text-[clamp(2.2rem,5.4vw,6.2rem)] whitespace-nowrap"
            >
              {PROFILE.lastName}
            </span>
            <span className="mt-2.5 text-[10px] uppercase tracking-[0.18em] text-[#1c1c1c]/45 font-medium hidden lg:block">
              [ EST. 2026 ]
            </span>
          </motion.div>
        </div>

        {/* Centered Monochrome Portrait anchored cleanly to the bottom border
            Shifted slightly left (-translate-x-[5%]) so the right-facing head silhouette
            sits optically dead-center between SUNDARA and CHOLIESWARAN */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ y: 34, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex items-end justify-center w-[300px] sm:w-[340px] md:w-[385px] lg:w-[440px] xl:w-[490px] 2xl:w-[540px] sm:-translate-x-[5%] mx-auto pointer-events-none select-none"
        >
          <img
            src="/hero-portrait.png"
            alt="Sundaracholieswaran"
            className="block w-full h-auto max-h-[54vh] sm:max-h-[68vh] lg:max-h-[73vh] object-contain object-bottom bg-transparent border-none shadow-none mix-blend-multiply contrast-[1.04]"
          />
        </motion.div>
      </div>

      {/* Bottom Anchored Hero Bar: Intro + CTA (Left) & Tagline (Right) */}
      <div className="relative z-30 border-t border-[#1c1c1c] bg-[#f4f4f2]/92 backdrop-blur-[3px]">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Bottom-left: 2-line intro + sage-green [ CONTACT ] button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 px-4 sm:px-8 lg:px-10 py-4 sm:py-5 md:border-r border-[#1c1c1c]"
          >
            <p className="text-[13px] sm:text-[14px] leading-snug text-[#1c1c1c] max-w-[42ch] font-medium">
              8th-Semester AI &amp; Data Science Student building Python, AI/ML,
              and clean data workflows.
            </p>
            <SageButton href="#contact" className="self-start sm:self-auto">
              [ CONTACT ]
            </SageButton>
          </motion.div>

          {/* Bottom-right: Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 flex items-center justify-between md:justify-end gap-4 px-4 sm:px-8 lg:px-10 py-3 sm:py-5 border-t md:border-t-0 border-[#1c1c1c]/20"
          >
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#1c1c1c] flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#c5d6ba] border border-[#1c1c1c] inline-block" />
              {PROFILE.tagline}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
