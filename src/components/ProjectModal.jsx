import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight } from 'lucide-react'
import SageButton from './SageButton'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-[3px]"
          />

          {/* Modal container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#1c1c1c] text-[#f4f4f2] border border-white/25"
          >
            {/* Top header bar */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-white/15 bg-[#151515] sticky top-0 z-20">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em]">
                <span className="text-[#c5d6ba] font-semibold">
                  [ {project.number} ]
                </span>
                <span className="text-white/50">{project.category}</span>
                <span className="hidden sm:inline text-white/30">
                  // {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 flex items-center justify-center border border-white/20 hover:bg-[#c5d6ba] hover:text-[#1c1c1c] hover:border-[#c5d6ba] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Preview visual */}
            <div className="relative h-48 sm:h-60 w-full overflow-hidden border-b border-white/15 bg-[#111]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c]/85 via-transparent to-transparent" />
              <h3
                id="modal-title"
                className="absolute bottom-3.5 left-5 right-5 font-display uppercase text-[#f4f4f2] text-2xl sm:text-3xl leading-none tracking-tight"
              >
                {project.title}
              </h3>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#c5d6ba] mb-2">
                  [ summary ]
                </div>
                <p className="text-[15px] leading-[1.7] text-[#f4f4f2]/85 font-light">
                  {project.summary}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[#c5d6ba] mb-3">
                    [ key highlights ]
                  </div>
                  <ul className="space-y-2 border-t border-white/10 pt-3">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[13px] sm:text-[14px] text-[#f4f4f2]/75 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c5d6ba] shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#c5d6ba] mb-3">
                  [ tools used ]
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] border border-white/20 bg-white/5 text-[#f4f4f2]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer actions */}
              <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <SageButton
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-[#c5d6ba]"
                >
                  <span>[ OPEN ON GITHUB ]</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
                </SageButton>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-[11px] uppercase tracking-[0.16em] text-white/55 hover:text-[#f4f4f2] transition-colors cursor-pointer px-2 py-1"
                >
                  [ Close · ESC ]
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
