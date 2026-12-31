import { motion } from 'framer-motion'

export default function SageButton({
  children,
  href,
  onClick,
  target,
  rel,
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 bg-[#c5d6ba] hover:bg-[#b5caa7] text-[#1c1c1c] border border-[#1c1c1c] px-5 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer select-none whitespace-nowrap'

  const motionProps = {
    whileHover: { y: -1 },
    whileTap: { scale: 0.96 },
    transition: { type: 'spring', stiffness: 450, damping: 24 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={`${baseClasses} ${className}`}
        {...motionProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseClasses} ${className}`}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
