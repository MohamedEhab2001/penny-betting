import { AnimatePresence, motion } from 'framer-motion'
import type { Hand } from '../../domain/hand/Hand'
import { TileFace } from './TileFace'
import styles from './HistoryStrip.module.css'

interface HistoryStripProps {
  hands: Hand[]
}

export function HistoryStrip({ hands }: HistoryStripProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.label}>History</div>
      {hands.length === 0 ? (
        <div className={styles.empty}>No hands played yet.</div>
      ) : (
        <div className={styles.row}>
          <AnimatePresence initial={false}>
            {hands.map((hand, index) => (
              <motion.div
                className={styles.entry}
                key={index}
                layout
                initial={{ opacity: 0, scale: 0.7, x: 30 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.entryTiles}>
                  {hand.tiles.map(({ tile, value }) => (
                    <TileFace key={tile.id} tile={tile} value={value} size="sm" />
                  ))}
                </div>
                <div className={styles.entryTotal}>{hand.total}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
