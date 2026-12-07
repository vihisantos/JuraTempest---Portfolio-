import { useCallback, useEffect, useState } from 'react'
import PhaserWorld from './PhaserWorld'
import { findNearbyForestNpc, isForestNpcTile } from './game/forest-npcs'
import {
  START_POSITION,
  moveOnGrid,
  type GridPosition,
} from './game/world-grid'
import './world-scene.css'

function WorldScene({ onReturn }: { onReturn: () => void }) {
  const [player, setPlayer] = useState<GridPosition>(START_POSITION)
  const [message, setMessage] = useState('Explore o bosque. Há algo antigo esperando ao norte.')
  const [steps, setSteps] = useState(0)
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const nearbyNpc = findNearbyForestNpc(player)

  const interact = useCallback(() => {
    const npc = findNearbyForestNpc(player)
    if (!npc) {
      setMessage('Não há ninguém por perto para conversar.')
      return
    }

    setMessage(npc.dialogues[dialogueIndex % npc.dialogues.length])
    setDialogueIndex((index) => index + 1)
  }, [dialogueIndex, player])

  const move = useCallback((colDelta: number, rowDelta: number) => {
    const next = moveOnGrid(player, { col: colDelta, row: rowDelta })

    if (!next || isForestNpcTile(next)) {
      setMessage('O caminho está bloqueado. Procure outra passagem.')
      return
    }

    setPlayer(next)
    setSteps((count) => count + 1)
    setMessage(
      next.col === 6 && next.row <= 3
        ? 'As pedras antigas vibram sob seus pés...'
        : 'O Bosque do Limiar se estende diante de você.',
    )
  }, [player])

  useEffect(() => {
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

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'e') {
        event.preventDefault()
        interact()
        return
      }
      const direction = directions[event.key]
      if (!direction) return
      event.preventDefault()
      move(direction[0], direction[1])
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [interact, move])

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
        <PhaserWorld position={player} />
        <span className="sr-only" role="img" aria-label="Personagem do jogador">
          Personagem do jogador no bosque
        </span>
      </section>

      <aside className="world-dialogue" aria-live="polite">
        <span className="world-dialogue__portrait">✦</span>
        <div>
          <strong>DIÁRIO DE VIAGEM</strong>
          <p>{message}</p>
          {nearbyNpc && (
            <button className="world-dialogue__action" onClick={interact} type="button">
              FALAR COM {nearbyNpc.name.toUpperCase()} <span>[E]</span>
            </button>
          )}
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
