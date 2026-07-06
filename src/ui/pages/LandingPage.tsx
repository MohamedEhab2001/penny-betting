import type { Tile } from '../../domain/tiles/Tile'
import type { LeaderboardEntry } from '../../infrastructure/persistence/LeaderboardEntry'
import { TileFace } from '../components/TileFace'
import { Leaderboard } from '../components/Leaderboard'
import styles from './LandingPage.module.css'

const HERO_TILES: { tile: Tile; value: number }[] = [
  { tile: { id: 'hero-1', typeId: 'wind-north', category: 'wind' }, value: 5 },
  { tile: { id: 'hero-2', typeId: 'dragon-green', category: 'dragon' }, value: 5 },
  { tile: { id: 'hero-3', typeId: 'number-9', category: 'number' }, value: 9 },
  { tile: { id: 'hero-4', typeId: 'dragon-red', category: 'dragon' }, value: 5 },
  { tile: { id: 'hero-5', typeId: 'wind-east', category: 'wind' }, value: 5 },
]

interface LandingPageProps {
  leaderboardEntries: LeaderboardEntry[]
  onNewGame: () => void
}

export function LandingPage({ leaderboardEntries, onNewGame }: LandingPageProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.fan}>
        {HERO_TILES.map(({ tile, value }) => (
          <div key={tile.id}>
            <TileFace tile={tile} value={value} size="md" />
          </div>
        ))}
      </div>
      <div>
        <h1 className={styles.title}>Hand Betting Game</h1>
        <p className={styles.tagline}>Call the next hand, higher or lower.</p>
      </div>
      <button className={styles.newGame} onClick={onNewGame}>
        New Game
      </button>
      <Leaderboard entries={leaderboardEntries} />
    </div>
  )
}
