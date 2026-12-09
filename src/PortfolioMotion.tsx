import { createContext, useContext, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'

export const MotionEnabled = createContext(false)
export const ease = [0.24, 0.75, 0.28, 1] as const

const entrance: Variants = {
  resting: { opacity: 0.94, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease } },
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const enabled = useContext(MotionEnabled) && typeof IntersectionObserver !== 'undefined'
  return (
    <motion.div
      className={className}
      initial={enabled ? 'resting' : false}
      animate={enabled ? undefined : { opacity: 1, y: 0, transition: { duration: 0 } }}
      whileInView={enabled ? 'visible' : undefined}
      viewport={{ once: true, amount: 0.16 }}
      variants={entrance}
    >
      {children}
    </motion.div>
  )
}

type PhotoProps = { src: string; parallax: boolean }

function ParallaxPhoto({ src }: Pick<PhotoProps, 'src'>) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 750], [0, 24])
  return <motion.img className="hero-photo" src={src} alt="" fetchPriority="high" style={{ y }} />
}

export function BotanicalPhoto({ src, parallax }: PhotoProps) {
  return parallax
    ? <ParallaxPhoto src={src} />
    : <img className="hero-photo" src={src} alt="" fetchPriority="high" />
}
