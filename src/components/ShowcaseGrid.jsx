import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'
import InfiniteMarquee from './InfiniteMarquee'
import ProjectModal from './ProjectModal'

function ProjectCard({ project, index, onSelect, className = '' }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, rotate: project.tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: project.tilt }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{
        rotate: 0,
        scale: 1.06,
        zIndex: 30,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 22,
        mass: 0.8,
        opacity: { duration: 0.6, delay: index * 0.08 },
      }}
      style={{
        position: 'relative',
        zIndex: hovered ? 30 : 10 + (index % 2),
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(project)
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Open project details for ${project.shortTitle}`}
      className={`group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c5d6ba] bg-[#141414] border border-white/15 hover:border-[#c5d6ba] transition-colors ${className}`}
    >
      {/* Monochrome image frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0f0f0f] border-b border-white/12">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover grayscale contrast-110 brightness-95 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500"
        />

        {/* Subtle top-left editorial index badge */}
        <div className="absolute top-3 left-3 bg-[#1c1c1c]/85 backdrop-blur-[2px] border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f4f4f2]">
          {project.number}
        </div>

        {/* Hover inspect indicator */}
        <div className="absolute bottom-3 right-3 bg-[#c5d6ba] border border-[#1c1c1c] text-[#1c1c1c] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] flex items-center gap-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250">
          <span>[ INSPECT ]</span>
          <ArrowUpRight className="w-3 h-3" strokeWidth={2.2} />
        </div>
      </div>

      {/* Caption underneath with uppercase condensed title + bullet accents */}
      <div className="p-4 sm:p-5 bg-[#191919]">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display uppercase text-[#f4f4f2] text-[1.15rem] sm:text-[1.35rem] leading-[1.08] tracking-[0.01em] flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5d6ba] shrink-0 mt-2" />
            <span>{project.shortTitle}</span>
          </h3>
          <span className="text-[10px] uppercase tracking-[0.14em] text-white/40 shrink-0 pt-1">
            {project.year}
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-white/60">
          {project.tools.map((tool, i) => (
            <span key={tool} className="inline-flex items-center gap-2.5">
              <span>{tool}</span>
              {i < project.tools.length - 1 && (
                <span className="w-1 h-1 rounded-full bg-[#c5d6ba]/70" />
              )}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function ShowcaseGrid() {
  const [selectedProject, setSelectedProject] = useState(null)

  const rowOne = PROJECTS.slice(0, 3)
  const rowTwo = PROJECTS.slice(3, 5)

  return (
    <section
      id="work"
      className="relative swiss-grid-dark text-[#f4f4f2] border-b border-white/10 overflow-x-clip py-20 sm:py-28 lg:py-36"
    >
      {/* Giant subtle infinite background marquee behind cards */}
      <div className="pointer-events-none absolute inset-x-0 top-[30%] -translate-y-1/2 z-0 overflow-hidden">
        <InfiniteMarquee
          text="SUNDARA CHOLIESWARAN // AI & DATA SCIENCE"
          variant="dark"
          duration={38}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[76%] -translate-y-1/2 z-0 overflow-hidden">
        <InfiniteMarquee
          text="SELECTED WORK // PYTHON // ML // DATA"
          variant="dark"
          duration={44}
          reverse
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#c5d6ba] font-medium mb-4"
            >
              [ selected work · 01–05 ]
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display uppercase text-[#f4f4f2] leading-[0.92] text-[clamp(2.5rem,5.5vw,4.8rem)]"
            >
              PROJECTS &amp; CREDENTIALS
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-[12px] uppercase tracking-[0.14em] text-white/55 max-w-[30ch]"
          >
            Click any card to inspect summary, tools used, and GitHub link.
          </motion.p>
        </div>

        {/* Row 1: 3 Asymmetric Staggered Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-10 items-start">
          <div className="md:col-span-4 md:mt-0">
            <ProjectCard
              project={rowOne[0]}
              index={0}
              onSelect={setSelectedProject}
            />
          </div>
          <div className="md:col-span-4 md:mt-16 lg:mt-24">
            <ProjectCard
              project={rowOne[1]}
              index={1}
              onSelect={setSelectedProject}
            />
          </div>
          <div className="md:col-span-4 md:mt-6 lg:mt-8">
            <ProjectCard
              project={rowOne[2]}
              index={2}
              onSelect={setSelectedProject}
            />
          </div>
        </div>

        {/* Row 2: 2 Asymmetric Staggered Larger Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-12 items-start mt-10 md:mt-16 lg:mt-20">
          <div className="md:col-start-2 md:col-span-5 md:mt-8">
            <ProjectCard
              project={rowTwo[0]}
              index={3}
              onSelect={setSelectedProject}
            />
          </div>
          <div className="md:col-span-5 md:-mt-4 lg:-mt-6">
            <ProjectCard
              project={rowTwo[1]}
              index={4}
              onSelect={setSelectedProject}
            />
          </div>
        </div>
      </div>

      {/* Modal Popup */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
