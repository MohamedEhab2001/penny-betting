import { motion } from 'framer-motion'
import type { Hand } from '../../domain/hand/Hand'
import type { BetOutcome } from '../../domain/betting/IBetResolutionStrategy'
import { TileFace } from './TileFace'
import styles from './HandView.module.css'

interface HandViewProps {
  hand: Hand
  label: string
  size?: 'lg' | 'md' | 'sm'
  flash?: BetOutcome | null
}

const FLASH_COLOR: Record<BetOutcome, string> = {
  Win: 'var(--color-jade)',
  Loss: 'var(--color-lacquer)',
}

export function HandView({ hand, label, size = 'lg', flash = null }: HandViewProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.tiles}>
        {hand.tiles.map(({ tile, value }, index) => (
          <TileFace key={tile.id} tile={tile} value={value} size={size} dealIndex={index} />
        ))}
      </div>
      <div>
        <div className={styles.totalLabel}>{label}</div>
        <motion.div
          key={hand.total}
          className={styles.total}
          initial={{ scale: 1.25, color: flash ? FLASH_COLOR[flash] : 'var(--color-brass)' }}
          animate={{ scale: 1, color: 'var(--color-brass)' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {hand.total}
        </motion.div>
      </div>
    </div>
  )
}
