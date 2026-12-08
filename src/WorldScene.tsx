import { useCallback, useEffect, useState } from 'react'
import PhaserWorld from './PhaserWorld'
import { findNearbyForestNpc, isForestNpcTile } from './game/forest-npcs'
import {
  advanceDialogue,
  getDialogueNode,
  type DialogueSession,
} from './game/dialogue-runtime'
import { DIALOGUES } from './game/dialogues'
import {
  START_POSITION,
  moveOnGrid,
  type GridPosition,
} from './game/world-grid'
import './world-scene.css'

function WorldScene({ onReturn }: { onReturn: () => void }) {
  const [player, setPlayer] = useState<GridPosition>(START_POSITION)
  const [message, setMessage] = useState('Você desperta em uma floresta densa. Encontre a trilha que leva à estrada de Tempest.')
  const [steps, setSteps] = useState(0)
  const [dialogue, setDialogue] = useState<DialogueSession | null>(null)
  const nearbyNpc = findNearbyForestNpc(player)
  const activeDialogue = dialogue ? DIALOGUES[dialogue.dialogueId] : undefined
  const currentNode = activeDialogue && dialogue
    ? getDialogueNode(activeDialogue, dialogue.nodeId)
    : undefined

  const interact = useCallback(() => {
    const npc = findNearbyForestNpc(player)
    if (!npc) {
      setMessage('Não há ninguém por perto para conversar.')
      setDialogue(null)
      return
    }

    const definition = DIALOGUES[npc.dialogueId]
    if (!definition) {
      setMessage('Esta conversa ainda não está disponível.')
      setDialogue(null)
      return
    }

    setDialogue({ dialogueId: definition.id, nodeId: definition.startNodeId })
  }, [player])

  const move = useCallback((colDelta: number, rowDelta: number) => {
    if (dialogue) return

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
        : 'A floresta é densa, mas uma trilha parece cortar o bosque.',
    )
  }, [dialogue, player])

  const continueDialogue = useCallback((choiceId?: string) => {
    if (!dialogue || !activeDialogue || !currentNode) return
    const nextNode = advanceDialogue(activeDialogue, currentNode.id, choiceId)
    if (!nextNode) {
      setDialogue(null)
      setMessage('A conversa terminou. O bosque aguarda seus próximos passos.')
      return
    }

    setDialogue({ ...dialogue, nodeId: nextNode.id })
  }, [activeDialogue, currentNode, dialogue])

  useEffect(() => {
    const directions: Record<string, [number, number]> = {
      ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
      ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
      ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
      ArrowRight: [1, 0], d: [1, 0], D: [1, 0],
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'e' && !dialogue) {
        event.preventDefault()
        interact()
        return
      }
      if ((event.key === 'Enter' || event.key.toLowerCase() === 'e') && dialogue && currentNode) {
        if (currentNode.nextNodeId || !currentNode.choices?.length) {
          event.preventDefault()
          continueDialogue()
        }
        return
      }
      const direction = directions[event.key]
      if (!direction || dialogue) return
      event.preventDefault()
      move(direction[0], direction[1])
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [continueDialogue, currentNode, dialogue, interact, move])

  return (
    <main className="world-scene">
      <div className="world-scene__stars" aria-hidden="true" />
      <header className="world-hud">
        <div className="world-hud__identity">
          <span className="world-hud__crest">J</span>
          <span>
            <strong>TEMPEST</strong>
            <small>FLORESTA DE ENTRADA</small>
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

      <aside className="world-dialogue" aria-live="polite" aria-atomic="true">
        <span className="world-dialogue__portrait">✦</span>
        <div className="world-dialogue__content">
          <strong>{currentNode?.speaker ?? 'DIÁRIO DE VIAGEM'}</strong>
          <p>{currentNode?.text ?? message}</p>
          {!dialogue && nearbyNpc && (
            <button className="world-dialogue__action" onClick={interact} type="button">
              FALAR COM {nearbyNpc.name.toUpperCase()} <span>[E]</span>
            </button>
          )}
          {dialogue && currentNode?.choices && (
            <div className="world-dialogue__choices" aria-label="Escolhas de diálogo">
              {currentNode.choices.map((choice) => (
                <button key={choice.id} onClick={() => continueDialogue(choice.id)} type="button">
                  {choice.text}
                </button>
              ))}
            </div>
          )}
          {dialogue && !currentNode?.choices && (
            <button className="world-dialogue__action" onClick={() => continueDialogue()} type="button">
              {currentNode?.nextNodeId ? 'CONTINUAR' : 'ENCERRAR'} <span>[E]</span>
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
