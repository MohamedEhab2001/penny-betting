import type { GameOverReason } from '../../domain/engine/GamePhase'
import styles from './ScoreSummaryPage.module.css'

const REASON_COPY: Record<GameOverReason, string> = {
  TileValueBoundary: 'A tile’s value hit its limit.',
  DrawPileExhausted: 'The draw pile ran dry for the third time.',
}

interface ScoreSummaryPageProps {
  finalScore: number
  reason: GameOverReason
  onBackToLanding: () => void
}

export function ScoreSummaryPage({ finalScore, reason, onBackToLanding }: ScoreSummaryPageProps) {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Game Over</h1>
      <p className={styles.reason}>{REASON_COPY[reason]}</p>
      <div>
        <div className={styles.scoreLabel}>Final Score</div>
        <div className={`${styles.scoreValue} ${finalScore < 0 ? styles.negative : ''}`}>{finalScore}</div>
      </div>
      <button className={styles.backButton} onClick={onBackToLanding}>
        Back to Landing
      </button>
    </div>
  )
}
