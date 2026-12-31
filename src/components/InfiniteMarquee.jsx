import { motion } from 'framer-motion'

export default function InfiniteMarquee({
  text = 'SUNDARA CHOLIESWARAN // AI & DATA SCIENCE',
  variant = 'light',
  duration = 32,
  reverse = false,
  className = '',
}) {
  const colorClass =
    variant === 'dark' ? 'marquee-stroke-dark' : 'marquee-stroke-light'

  const repeated = Array.from({ length: 4 }, (_, i) => i)

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-x-hidden w-full ${className}`}
    >
      <motion.div
        className="flex w-max whitespace-nowrap will-change-transform"
        animate={{
          x: reverse ? ['-50%', '0%'] : ['0%', '-50%'],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
        }}
      >
        {repeated.map((idx) => (
          <span
            key={idx}
            className={`font-display uppercase leading-none tracking-[-0.02em] text-[clamp(4.5rem,13vw,12rem)] pr-16 ${colorClass}`}
          >
            {text}&nbsp;&nbsp;&nbsp;
          </span>
        ))}
      </motion.div>
    </div>
  )
}
