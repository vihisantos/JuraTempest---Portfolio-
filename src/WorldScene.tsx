import { useCallback, useEffect, useMemo, useState } from 'react'
import './world-scene.css'

type Position = { col: number; row: number }
type TileKind = 'grass' | 'path' | 'stone'

const GRID_SIZE = 13
const START: Position = { col: 6, row: 9 }
const BLOCKED = new Set([
  '2,2', '3,2', '9,2', '10,2',
  '1,4', '2,4', '10,4', '11,4',
  '3,6', '9,6', '2,8', '10,8',
  '4,10', '8,10',
])
const TREES = new Set([
  '2,2', '3,2', '9,2', '10,2',
  '1,4', '2,4', '10,4', '11,4',
  '3,6', '9,6', '2,8', '10,8',
  '4,10', '8,10',
])
const STONES = new Set(['6,2', '6,3', '6,4', '6,5', '6,6', '6,7', '6,8'])
const keyOf = ({ col, row }: Position) => `${col},${row}`

function tileKind(col: number, row: number): TileKind {
  if (STONES.has(keyOf({ col, row }))) return 'stone'
  if (col === 6 || row === 9 || (col >= 5 && col <= 7 && row >= 8)) return 'path'
  return 'grass'
}

function WorldScene({ onReturn }: { onReturn: () => void }) {
  const [player, setPlayer] = useState<Position>(START)
  const [message, setMessage] = useState('Explore o bosque. Há algo antigo esperando ao norte.')
  const [steps, setSteps] = useState(0)

  const move = useCallback((colDelta: number, rowDelta: number) => {
    const next = { col: player.col + colDelta, row: player.row + rowDelta }
    if (
      next.col < 0 || next.row < 0 ||
      next.col >= GRID_SIZE || next.row >= GRID_SIZE ||
      BLOCKED.has(keyOf(next))
    ) {
      setMessage('O caminho está bloqueado. Procure outra passagem.')
      return
    }

    setPlayer(next)
    setSteps((count) => count + 1)
    setMessage(
      next.col === 6 && next.row <= 3
        ? 'As pedras antigas vibram sob seus pés...'
        : 'O Bosque do Limiar se estende diante de você.'
    )
  }, [player])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const directions: Record<string, [number, number]> = {
        ArrowUp: [0, -1],
        w: [0, -1],
        W: [0, -1],
        ArrowDown: [0, 1],
        s: [0, 1],
        S: [0, 1],
        ArrowLeft: [-1, 0],
        a: [-1, 0],
        A: [-1, 0],
        ArrowRight: [1, 0],
        d: [1, 0],
        D: [1, 0],
      }
      const direction = directions[event.key]
      if (!direction) return
      event.preventDefault()
      move(direction[0], direction[1])
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [move])

  const tiles = useMemo(
    () =>
      Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => ({
        col: index % GRID_SIZE,
        row: Math.floor(index / GRID_SIZE),
      })).sort((a, b) => a.col + a.row - (b.col + b.row)),
    [],
  )

  const playerX = (player.col - player.row) * 42
  const playerY = (player.col + player.row - 12) * 22

  const tryMoveTo = (target: Position) => {
    const colDelta = target.col - player.col
    const rowDelta = target.row - player.row
    if (Math.abs(colDelta) + Math.abs(rowDelta) === 1) {
      move(colDelta, rowDelta)
    }
  }

  return (
    <main className="world-scene">
      <div className="world-scene__stars" aria-hidden="true" />
      <header className="world-hud">
        <div className="world-hud__identity">
          <span className="world-hud__crest">J</span>
          <span>
            <strong>TEMPEST</strong>
            <small>BOSQUE DO LIMIAR</small>
          </span>
        </div>
        <div className="world-hud__status">
          <span className="world-hud__level">NÍVEL 01</span>
          <span className="world-hud__steps">{steps.toString().padStart(3, '0')} PASSOS</span>
        </div>
        <button aria-label="Voltar ao menu" className="world-hud__back" onClick={onReturn} type="button">
          ← MENU
        </button>
      </header>

      <section className="world-viewport" aria-label="Área explorável do Bosque do Limiar">
        <div
          className="world-plane"
          style={{
            transform: `translate(calc(-50% - ${playerX}px), calc(-50% - ${playerY}px))`,
          }}
        >
          {tiles.map(({ col, row }) => {
            const position = { col, row }
            const blocked = BLOCKED.has(keyOf(position))
            const x = (col - row) * 42
            const y = (col + row - 12) * 22
            return (
              <button
                aria-label={`Terreno ${col + 1}, ${row + 1}`}
                className={`world-tile world-tile--${tileKind(col, row)}${blocked ? ' world-tile--blocked' : ''}`}
                key={keyOf(position)}
                onClick={() => tryMoveTo(position)}
                style={{ left: x - 42, top: y - 23 }}
                tabIndex={-1}
                type="button"
              />
            )
          })}

          {Array.from(TREES).map((key) => {
            const [col, row] = key.split(',').map(Number)
            return (
              <span
                aria-hidden="true"
                className="world-tree"
                key={key}
                style={{
                  left: (col - row) * 42 - 18,
                  top: (col + row - 12) * 22 - 63,
                }}
              >
                <span />
              </span>
            )
          })}

          <div
            aria-label="Personagem do jogador"
            className="hero-sprite"
            role="img"
            style={{ left: playerX - 14, top: playerY - 39 }}
          >
            <span className="hero-sprite__shadow" />
            <span className="hero-sprite__cape" />
            <span className="hero-sprite__body" />
            <span className="hero-sprite__head" />
            <span className="hero-sprite__hair" />
          </div>

          <div
            aria-hidden="true"
            className="ancient-marker"
            style={{ left: (6 - 6) * 42 - 17, top: (6 + 1 - 12) * 22 - 39 }}
          >
            <span />
          </div>
        </div>
      </section>

      <aside className="world-dialogue" aria-live="polite">
        <span className="world-dialogue__portrait">✦</span>
        <div>
          <strong>DIÁRIO DE VIAGEM</strong>
          <p>{message}</p>
        </div>
      </aside>

      <div className="world-controls" aria-label="Controles de movimento">
        <button aria-label="Mover para cima" onClick={() => move(0, -1)} type="button">↑</button>
        <div>
          <button aria-label="Mover para esquerda" onClick={() => move(-1, 0)} type="button">←</button>
          <button aria-label="Mover para baixo" onClick={() => move(0, 1)} type="button">↓</button>
          <button aria-label="Mover para direita" onClick={() => move(1, 0)} type="button">→</button>
        </div>
      </div>

      <div className="world-help">
        <span>W A S D</span> OU <span>↑ ↓ ← →</span> PARA SE MOVER
      </div>
    </main>
  )
}

export default WorldScene
