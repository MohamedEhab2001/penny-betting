import type { LeaderboardEntry } from '../../infrastructure/persistence/LeaderboardEntry'
import styles from './Leaderboard.module.css'

interface LeaderboardProps {
  entries: LeaderboardEntry[]
}

export function Leaderboard({ entries }: LeaderboardProps) {
  return (
    <div className={styles.wrap}>
      <h2 className={styles.title}>Top Hands</h2>
      {entries.length === 0 ? (
        <p className={styles.empty}>No scores yet. Be the first to call it.</p>
      ) : (
        <ol className={styles.list}>
          {entries.map((entry, index) => (
            <li className={styles.row} key={entry.achievedAt}>
              <span className={styles.rank}>{index + 1}</span>
              <span className={`${styles.score} ${entry.score < 0 ? styles.negative : ''}`}>{entry.score}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
