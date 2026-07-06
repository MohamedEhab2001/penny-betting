import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { GameEngineProvider } from './ui/context/GameEngineProvider'
import { useGame } from './ui/hooks/useGame'
import { useGameEngine } from './ui/hooks/useGameEngine'
import { LandingPage } from './ui/pages/LandingPage'
import { GameplayPage } from './ui/pages/GameplayPage'
import { ScoreSummaryPage } from './ui/pages/ScoreSummaryPage'
import type { BetOutcome } from './domain/betting/IBetResolutionStrategy'

function GameShell() {
  const { engine, leaderboard } = useGame()
  const phase = useGameEngine(engine)
  const [flash, setFlash] = useState<BetOutcome | null>(null)

  useEffect(
    () =>
      engine.on('GameOver', ({ finalScore }) => {
        leaderboard.submitScore({ score: finalScore, achievedAt: Date.now() })
      }),
    [engine, leaderboard],
  )

  useEffect(
    () =>
      engine.on('BetResolved', ({ outcome }) => {
        setFlash(outcome)
        window.setTimeout(() => setFlash(null), 700)
      }),
    [engine],
  )

  if (phase.kind === 'Landing') {
    return <LandingPage leaderboardEntries={leaderboard.getTopScores(5)} onNewGame={() => engine.startGame()} />
  }

  if (phase.kind === 'GameOver') {
    return (
      <ScoreSummaryPage
        finalScore={phase.finalScore}
        reason={phase.reason}
        onBackToLanding={() => engine.exitToLanding()}
      />
    )
  }

  return (
    <GameplayPage
      currentHand={phase.currentHand}
      history={phase.history}
      score={phase.score}
      streak={phase.streak}
      drawPileCount={phase.drawPileCount}
      discardPileCount={phase.discardPileCount}
      flash={flash}
      onBet={(direction) => engine.placeBet(direction)}
      onExit={() => engine.exitToLanding()}
    />
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GameEngineProvider>
        <GameShell />
      </GameEngineProvider>
    </MotionConfig>
  )
}
