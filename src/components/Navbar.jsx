import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolioData'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b border-[#1c1c1c]">
        <div className="flex items-stretch justify-between h-14">
          {/* Left menu trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="flex items-center justify-center w-14 sm:w-16 border-r border-[#1c1c1c] hover:bg-[#c5d6ba] transition-colors cursor-pointer shrink-0"
          >
            {menuOpen ? (
              <X className="w-5 h-5 text-[#1c1c1c]" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5 text-[#1c1c1c]" strokeWidth={1.75} />
            )}
          </button>

          {/* Center identity marker */}
          <a
            href="#top"
            className="hidden md:flex items-center gap-2.5 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c1c1c] hover:opacity-70 transition-opacity mr-auto"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#1c1c1c]" />
            <span>{PROFILE.fullName}</span>
            <span className="text-[#1c1c1c]/40 font-normal">// 2026</span>
          </a>

          {/* Desktop 4 smooth-scrolling nav links with vertical dividers & dot accents */}
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-stretch ml-auto"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group flex items-center gap-2.5 px-5 lg:px-8 border-l border-[#1c1c1c] text-[11px] font-medium uppercase tracking-[0.16em] text-[#1c1c1c] hover:bg-[#c5d6ba] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1c1c1c] opacity-35 group-hover:opacity-100 transition-opacity" />
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Mobile compact brand + quick link */}
          <div className="flex sm:hidden items-center justify-between flex-1 px-4">
            <a
              href="#top"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1c1c1c]"
            >
              S. CHOLIESWARAN
            </a>
            <a
              href="#contact"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] bg-[#c5d6ba] border border-[#1c1c1c] px-3 py-1.5 text-[#1c1c1c]"
            >
              [ Contact ]
            </a>
          </div>
        </div>
        {/* Delicate sage scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full bg-[#1c1c1c] origin-left"
        />
      </header>

      {/* Slide-down Swiss grid menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[#1c1c1c]/50 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ y: '-100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-14 left-0 right-0 z-40 bg-[#f4f4f2] border-b border-[#1c1c1c] shadow-none"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#1c1c1c]">
                {NAV_LINKS.map((link, i) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="group flex flex-col justify-between p-6 md:p-8 min-h-[110px] hover:bg-[#c5d6ba] transition-colors"
                  >
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#1c1c1c]/60">
                      0{i + 1}
                    </span>
                    <div className="flex items-end justify-between mt-4">
                      <span className="font-display uppercase text-4xl tracking-tight text-[#1c1c1c] leading-none">
                        {link.label}
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-[#1c1c1c] opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#1c1c1c] text-[#f4f4f2] text-[11px] uppercase tracking-[0.14em]">
                <span>{PROFILE.email}</span>
                <span className="text-[#c5d6ba]">{PROFILE.tagline}</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
