import type { BetDirection } from '../../domain/betting/BetDirection'
import styles from './BettingControls.module.css'

interface BettingControlsProps {
  onBet: (direction: BetDirection) => void
  disabled?: boolean
}

export function BettingControls({ onBet, disabled }: BettingControlsProps) {
  return (
    <div className={styles.wrap}>
      <button className={`${styles.button} ${styles.higher}`} onClick={() => onBet('Higher')} disabled={disabled}>
        Bet Higher
      </button>
      <button className={`${styles.button} ${styles.lower}`} onClick={() => onBet('Lower')} disabled={disabled}>
        Bet Lower
      </button>
    </div>
  )
}
