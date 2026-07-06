import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { BetDirection } from '../../domain/betting/BetDirection'
import type { BetOutcome } from '../../domain/betting/IBetResolutionStrategy'
import type { Hand } from '../../domain/hand/Hand'
import { HandView } from '../components/HandView'
import { PileCounter } from '../components/PileCounter'
import { BettingControls } from '../components/BettingControls'
import { HistoryStrip } from '../components/HistoryStrip'
import styles from './GameplayPage.module.css'

interface GameplayPageProps {
  currentHand: Hand
  history: Hand[]
  score: number
  streak: number
  drawPileCount: number
  discardPileCount: number
  flash: BetOutcome | null
  onBet: (direction: BetDirection) => void
  onExit: () => void
}

export function GameplayPage({
  currentHand,
  history,
  score,
  streak,
  drawPileCount,
  discardPileCount,
  flash,
  onBet,
  onExit,
}: GameplayPageProps) {
  const [scoreDelta, setScoreDelta] = useState<number | null>(null)
  const prevScoreRef = useRef(score)

  useEffect(() => {
    const diff = score - prevScoreRef.current
    prevScoreRef.current = score
    if (diff === 0) return

    setScoreDelta(diff)
    const timeout = window.setTimeout(() => setScoreDelta(null), 900)
    return () => window.clearTimeout(timeout)
  }, [score])

  return (
    <div className={styles.wrap}>
      <div className={styles.topBar}>
        <button className={styles.exitButton} onClick={onExit}>
          Exit
        </button>
        <PileCounter drawPileCount={drawPileCount} discardPileCount={discardPileCount} />
      </div>

      <div className={styles.scoreRow}>
        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Score</span>
          <span className={styles.scoreValue}>{score}</span>
          <AnimatePresence>
            {scoreDelta !== null && (
              <motion.span
                key={score}
                className={scoreDelta > 0 ? styles.deltaWin : styles.deltaLoss}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: -18 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {scoreDelta > 0 ? `+${scoreDelta}` : scoreDelta}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Streak</span>
          <span className={styles.scoreValue}>{streak}</span>
        </div>
      </div>

      <div className={styles.stage}>
        <HandView hand={currentHand} label="Current Hand" flash={flash} />
        <BettingControls onBet={onBet} />
      </div>

      <div className={styles.footer}>
        <HistoryStrip hands={history} />
      </div>
    </div>
  )
}
