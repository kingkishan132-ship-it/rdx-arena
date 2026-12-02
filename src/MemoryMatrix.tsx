import { useEffect, useState } from 'react'
import {
  X,
  RotateCcw,
} from 'lucide-react'

type GamePhase =
  | 'ready'
  | 'memorize'
  | 'play'
  | 'round-complete'
  | 'finished'
  | 'complete'

function createPattern(count: number): number[] {
  const tiles = Array.from({ length: 25 }, (_, i) => i)

  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[tiles[i], tiles[j]] = [tiles[j], tiles[i]]
  }

  return tiles.slice(0, count)
}

export default function MemoryMatrix({
  onClose,
}: {
  onClose: () => void
}) {
  const [phase, setPhase] = useState<GamePhase>('ready')
  const [round, setRound] = useState(1)
const [completedRounds, setCompletedRounds] = useState(0)
  const [pattern, setPattern] = useState<number[]>([])
  const [found, setFound] = useState<number[]>([])
  const [selected, setSelected] = useState<number[]>([])
  const [score, setScore] = useState(0)
  const [bankedCoins, setBankedCoins] = useState(0)
const [bankedGrade, setBankedGrade] = useState(0)
const [roundCoins, setRoundCoins] = useState(0)
const [roundGrade, setRoundGrade] = useState(0)
  const [timeLeft, setTimeLeft] = useState(20)

  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem('rdx-memory-best') || 0)
    } catch {
      return 0
    }
  })

  const startRound = (nextRound: number) => {
    setRound(nextRound)
    setPattern(createPattern(Math.min(4 + nextRound, 15)))
    setFound([])
    setSelected([])
    setTimeLeft(20)
    setPhase('memorize')
  }

  const startGame = () => {
    setScore(0)
setCompletedRounds(0)
    setBankedCoins(0)
setBankedGrade(0)
setRoundCoins(0)
setRoundGrade(0)
    startRound(1)
  }

  useEffect(() => {
    if (phase !== 'memorize') return

    const timeout = window.setTimeout(() => {
      setPhase('play')
    }, 2000)

    return () => window.clearTimeout(timeout)
  }, [phase, round])

  useEffect(() => {
    if (phase !== 'play') return

    const interval = window.setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          setPhase('finished')
          return 0
        }

        return previous - 1
      })
    }, 1000)

    return () => window.clearInterval(interval)
  }, [phase])

  useEffect(() => {
  if (phase !== 'round-complete') return

  const timeout = window.setTimeout(() => {
    if (completedRounds >= 7) {
      setPhase('complete')
    } else {
      startRound(round + 1)
    }
  }, 900)

  return () => window.clearTimeout(timeout)
}, [phase, round, completedRounds])

  useEffect(() => {
    if (phase !== 'finished') return

    setBestScore((previous) => {
      const nextBest = Math.max(previous, score)

      try {
        localStorage.setItem(
          'rdx-memory-best',
          String(nextBest)
        )
      } catch {
        // Local storage unavailable
      }

      return nextBest
    })
  }, [phase, score])

  const handleTileClick = (index: number) => {
    if (phase !== 'play') return
    if (selected.includes(index)) return

    setSelected((previous) => [...previous, index])

    if (pattern.includes(index)) {
      const nextFound = [...found, index]
      setFound(nextFound)
      setRoundCoins((previous) => previous + 10)
setRoundGrade((previous) => previous + 10)
setScore((previous) => previous + 10)
      if (nextFound.length === pattern.length) {
  setBankedCoins((previous) => previous + roundCoins + 10)
  setBankedGrade((previous) => previous + roundGrade + 10)
  setRoundCoins(0)
  setRoundGrade(0)
setCompletedRounds((previous) => previous + 1)
  setPhase('round-complete')
}
    } else {
  setRoundCoins(0)
  setRoundGrade(0)
  setPhase('finished')

  window.setTimeout(() => {
    setSelected((previous) =>
      previous.filter((tile) => tile !== index)
    )
  }, 450)
}
 } 

  const progress = Math.min((completedRounds / 7) * 100, 100)

  return (
    <div className="memory-game">

      <div className="memory-heading">
        <div>
          <div className="eyebrow">
            STAGE 01 · BRAIN CHALLENGE
          </div>
          <h2>Memory Matrix</h2>
          <p>Remember the pattern. Find every highlighted tile.</p>
        </div>

        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Close game"
        >
          <X size={20} />
        </button>
      </div>

      <div className="memory-stats">
        <div className="memory-stat">
          <span>SCORE</span>
          <strong>{score}</strong>
        </div>

        <div className="memory-stat">
          <span>ROUND</span>
          <strong>{round}</strong>
        </div>

        <div className="memory-stat">
          <span>TIME</span>
          <strong>{timeLeft}s</strong>
        </div>

        <div className="memory-stat">
          <span>BEST</span>
          <strong>{bestScore}</strong>
        </div>
      </div>

      <div className="memory-lives">
  <span>Banked: 🪙 {bankedCoins}</span>
  <span>At risk: 🪙 {roundCoins}</span>
  <span>Grade: {bankedGrade + roundGrade}</span>
</div>
      <div className="progress-header">
  <span>ARENA PROGRESS</span>
  <strong>{completedRounds}/7 ROUNDS</strong>
  <span>{Math.round(progress)}%</span>
</div>

<div className="memory-progress">
  <div
    className="memory-progress-fill"
    style={{ width: `${progress}%` }}
  >
    <span className="progress-head" />
  </div>
</div>

      <div className="memory-message">
        {phase === 'ready' && 'Ready to test your memory?'}
        {phase === 'memorize' && '👀 Remember these highlighted tiles!'}
        {phase === 'play' && `Find the pattern: ${found.length}/${pattern.length}`}
        {phase === 'round-complete' && '✓ Round complete! Get ready...'}
        {phase === 'finished' && 'Game over! See how you performed.'}
      </div>

      <div className="memory-grid">
        {Array.from({ length: 25 }, (_, index) => {
          const isTarget = pattern.includes(index)
          const isFound = found.includes(index)
          const isWrong = selected.includes(index) && !isTarget

          return (
            <button
              key={index}
              disabled={phase !== 'play' || selected.includes(index)}
              onClick={() => handleTileClick(index)}
              aria-label={`Tile ${index + 1}`}
              className={[
                'memory-tile',
                phase === 'memorize' && isTarget ? 'tile-preview' : '',
                isFound ? 'tile-correct' : '',
                isWrong ? 'tile-wrong' : '',
                isFound || isWrong ? 'tile-open' : '',
              ].join(' ')}
                >
              <span className="memory-tile-inner">
                <span className="memory-tile-face memory-tile-front">
                  {phase === 'memorize' && isTarget ? '✦' : ''}
                </span>

                <span className="memory-tile-face memory-tile-back">
                  {isFound ? '🧠' : isWrong ? '💥' : ''}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      {phase === 'ready' && (
        <button
          className="primary-button memory-action"
          onClick={startGame}
        >
          Start game
        </button>
      )}

      {phase === 'finished' && (
        <div className="memory-result">
          <div className="result-score">{score}</div>
          <p>Final score</p>
          <p>You reached round {round}.</p>

          {score >= bestScore && score > 0 && (
            <strong>🏆 New personal best!</strong>
          )}

          <button
            className="primary-button memory-action"
            onClick={startGame}
          >
            <RotateCcw size={17} /> Play again
          </button>

          <button
            className="text-button"
            onClick={onClose}
          >
            Back to arena
          </button>
        </div>
      )}

      <div className="memory-instructions">
        <strong>How to play</strong>
        <p>1. Watch the highlighted tiles for 2 seconds.</p>
        <p>2. Select the same tiles after they disappear.</p>
        <p>3. Each correct tile earns 10 points.</p>
        <p>4. Wrong tile loses all unbanked coins and grade points.</p>
<p>5. Completing a round secures its rewards.</p>
        <p>6. You have 20 seconds per round.</p>
      </div>

    </div>
  )
}
