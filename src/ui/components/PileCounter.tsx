import type { CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import styles from './PileCounter.module.css'

const STACK_BREAKPOINTS = [5, 15, 30] as const
const MAX_LAYERS = STACK_BREAKPOINTS.length + 1

function stackLayers(size: number): number {
  if (size <= 0) return 0
  const bucket = STACK_BREAKPOINTS.findIndex((b) => size <= b)
  return bucket === -1 ? MAX_LAYERS : bucket + 1
}

function TileStack({ layers }: { layers: number }) {
  return (
    <div className={styles.stack} aria-hidden="true">
      {layers === 0 && <div className={styles.stackEmpty} />}
      {Array.from({ length: layers }, (_, i) => (
        <div key={i} className={styles.tileBack} style={{ '--i': i } as CSSProperties} />
      ))}
    </div>
  )
}

function AnimatedCount({ value }: { value: number }) {
  return (
    <span className={styles.countTrack}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          className={styles.count}
          initial={{ y: -14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 14, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'linear' }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

interface PileProps {
  label: string
  size: number
  variant: 'draw' | 'discard'
}

function Pile({ label, size, variant }: PileProps) {
  return (
    <div className={styles.item} data-variant={variant}>
      <TileStack layers={stackLayers(size)} />
      <span className={styles.label}>{label}</span>
      <AnimatedCount value={size} />
    </div>
  )
}

interface PileCounterProps {
  drawPileCount: number
  discardPileCount: number
}

export function PileCounter({ drawPileCount, discardPileCount }: PileCounterProps) {
  return (
    <div className={styles.wrap}>
      <Pile label="Draw" size={drawPileCount} variant="draw" />
      <Pile label="Discard" size={discardPileCount} variant="discard" />
    </div>
  )
}
