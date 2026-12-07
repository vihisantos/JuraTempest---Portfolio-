import { useCallback, useEffect, useState } from 'react'
import PhaserWorld from './PhaserWorld'
import { findNearbyForestNpc, isForestNpcTile } from './game/forest-npcs'
import { findNearbyForestInteractable, isForestInteractableTile } from './game/forest-interactables'
import {
  advanceDialogue,
  getDialogueNode,
  type DialogueSession,
} from './game/dialogue-runtime'
import { DIALOGUES } from './game/dialogues'
import { createQuestProgress, recordQuestEvent } from './game/quest-runtime'
import { FOREST_EXPLORATION_QUEST } from './game/quests'
import {
  START_POSITION,
  moveOnGrid,
  type GridPosition,
} from './game/world-grid'
import './world-scene.css'

type MenuPanel = 'character' | 'inventory' | 'skills' | 'journal' | 'settings'

const MENU_ITEMS: { id: MenuPanel; label: string; shortcut: string }[] = [
  { id: 'character', label: 'Personagem', shortcut: 'C' },
  { id: 'inventory', label: 'Inventário', shortcut: 'I' },
  { id: 'skills', label: 'Habilidades', shortcut: 'K' },
  { id: 'journal', label: 'Diário de missões', shortcut: 'J' },
  { id: 'settings', label: 'Configurações', shortcut: 'O' },
]

const PANEL_TITLES: Record<MenuPanel, string> = {
  character: 'Personagem',
  inventory: 'Inventário',
  skills: 'Habilidades',
  journal: 'Diário de missões',
  settings: 'Configurações',
}

function WorldScene({ onReturn }: { onReturn: () => void }) {
  const [player, setPlayer] = useState<GridPosition>(START_POSITION)
  const [message, setMessage] = useState('Explore o bosque. Há algo antigo esperando ao norte.')
  const [steps, setSteps] = useState(0)
  const [dialogue, setDialogue] = useState<DialogueSession | null>(null)
  const [questProgress, setQuestProgress] = useState(() => createQuestProgress(FOREST_EXPLORATION_QUEST))
  const [markerDiscovered, setMarkerDiscovered] = useState(false)
  const [activePanel, setActivePanel] = useState<MenuPanel | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const nearbyNpc = findNearbyForestNpc(player)
  const nearbyInteractable = findNearbyForestInteractable(player)
  const activeDialogue = dialogue ? DIALOGUES[dialogue.dialogueId] : undefined
  const currentNode = activeDialogue && dialogue
    ? getDialogueNode(activeDialogue, dialogue.nodeId)
    : undefined
  const isInputLocked = Boolean(activePanel || isPaused || dialogue)

  const interact = useCallback(() => {
    const npc = findNearbyForestNpc(player)
    if (!npc) {
      if (nearbyInteractable?.id === 'ancient-marker') {
        if (markerDiscovered) {
          setMessage('O marco antigo permanece em silêncio. Sua inscrição já foi registrada no diário.')
          return
        }
        setMarkerDiscovered(true)
        setQuestProgress((progress) => recordQuestEvent(FOREST_EXPLORATION_QUEST, progress, 'inspect-ancient-marker'))
        setMessage('Você toca o marco. Runas antigas brilham por um instante e revelam um fragmento da história de Tempest.')
        return
      }
      setMessage('Não há ninguém ou objeto de interesse por perto.')
      setDialogue(null)
      return
    }

    const definition = DIALOGUES[npc.dialogueId]
    if (!definition) {
      setMessage('Esta conversa ainda não está disponível.')
      setDialogue(null)
      return
    }

    setQuestProgress((progress) => recordQuestEvent(FOREST_EXPLORATION_QUEST, progress, 'talk-to-forest-guide'))
    setDialogue({ dialogueId: definition.id, nodeId: definition.startNodeId })
  }, [markerDiscovered, nearbyInteractable, player])

  const move = useCallback((colDelta: number, rowDelta: number) => {
    if (isInputLocked) return

    const next = moveOnGrid(player, { col: colDelta, row: rowDelta })
    if (!next || isForestNpcTile(next) || isForestInteractableTile(next)) {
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
  }, [isInputLocked, player])

  const continueDialogue = useCallback((choiceId?: string) => {
    if (!dialogue || !activeDialogue || !currentNode) return
    const nextNode = advanceDialogue(activeDialogue, currentNode.id, choiceId)
    if (choiceId === 'landmark') {
      const nextProgress = recordQuestEvent(FOREST_EXPLORATION_QUEST, questProgress, 'ask-about-landmark')
      setQuestProgress(nextProgress)
      if (nextProgress.status === 'completed') setMessage('Missão concluída: O Bosque do Limiar. Você descobriu a história do marco antigo!')
    }
    if (!nextNode) {
      setDialogue(null)
      setMessage('A conversa terminou. O bosque aguarda seus próximos passos.')
      return
    }

    setDialogue({ ...dialogue, nodeId: nextNode.id })
  }, [activeDialogue, currentNode, dialogue, questProgress])

  const togglePanel = (panel: MenuPanel) => {
    setActivePanel((current) => current === panel ? null : panel)
  }

  useEffect(() => {
    const directions: Record<string, [number, number]> = {
      ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
      ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
      ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
      ArrowRight: [1, 0], d: [1, 0], D: [1, 0],
    }
    const shortcuts: Record<string, MenuPanel> = {
      c: 'character',
      i: 'inventory',
      k: 'skills',
      j: 'journal',
      o: 'settings',
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        if (activePanel) {
          setActivePanel(null)
        } else {
          setIsPaused((paused) => !paused)
        }
        return
      }

      const shortcut = shortcuts[event.key.toLowerCase()]
      if (shortcut && !dialogue && !isPaused) {
        event.preventDefault()
        setActivePanel((current) => current === shortcut ? null : shortcut)
        return
      }

      if (activePanel || isPaused) return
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
  }, [activePanel, continueDialogue, currentNode, dialogue, interact, isPaused, move])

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
        <div className="world-hud__player">
          <div className="world-hud__player-heading">
            <strong>VIAJANTE</strong>
            <span>NÍVEL 01</span>
          </div>
          <div className="world-hud__meter" aria-label="Vida: 100 de 100">
            <span className="world-hud__meter-fill world-hud__meter-fill--health" />
          </div>
          <div className="world-hud__meter world-hud__meter--mana" aria-label="Energia: 40 de 40">
            <span className="world-hud__meter-fill world-hud__meter-fill--mana" />
          </div>
        </div>
        <nav className="world-hud__menu" aria-label="Menus do jogo">
          {MENU_ITEMS.map((item) => (
            <button
              aria-pressed={activePanel === item.id}
              className={activePanel === item.id ? 'is-active' : ''}
              key={item.id}
              onClick={() => togglePanel(item.id)}
              type="button"
            >
              <span>{item.label}</span>
              <kbd>{item.shortcut}</kbd>
            </button>
          ))}
          <button
            aria-label={isPaused ? 'Retomar jogo' : 'Pausar jogo'}
            className="world-hud__pause"
            onClick={() => setIsPaused((paused) => !paused)}
            type="button"
          >
            {isPaused ? '▶' : 'Ⅱ'}
          </button>
        </nav>
      </header>

      <section className="world-viewport" aria-label="Área explorável do Bosque do Limiar">
        <PhaserWorld position={player} isPaused={isPaused} soundEnabled={soundEnabled} onReady={() => setIsLoading(false)} />
        <span className="sr-only" role="img" aria-label="Personagem do jogador">
          Personagem do jogador no bosque
        </span>
      </section>

      {isLoading && (
        <div className="rpg-loading" role="status" aria-live="polite">
          <span className="rpg-loading__sigil">✦</span>
          <strong>Preparando sua jornada</strong>
          <span>Carregando o Bosque do Limiar...</span>
        </div>
      )}

      <div className="world-location" aria-live="polite">
        <span className="world-location__pin" aria-hidden="true">✦</span>
        <span><small>LOCALIZAÇÃO ATUAL</small><strong>Bosque do Limiar</strong></span>
        <span className="world-location__steps">{steps.toString().padStart(3, '0')} PASSOS</span>
      </div>

      <aside className="world-dialogue" aria-live="polite" aria-atomic="true">
        <span className="world-dialogue__portrait">✦</span>
        <div className="world-dialogue__content">
          <strong>{currentNode?.speaker ?? 'DIÁRIO DE VIAGEM'}</strong>
          <p>{currentNode?.text ?? message}</p>
          {!dialogue && nearbyInteractable && !nearbyNpc && (
            <button className="world-dialogue__action" onClick={interact} type="button">
              {markerDiscovered ? 'OBSERVAR MARCO ANTIGO' : 'INSPECIONAR MARCO ANTIGO'} <span>[E]</span>
            </button>
          )}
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
        <button aria-label="Mover para cima" disabled={isInputLocked} onClick={() => move(0, -1)} type="button">↑</button>
        <div>
          <button aria-label="Mover para esquerda" disabled={isInputLocked} onClick={() => move(-1, 0)} type="button">←</button>
          <button aria-label="Mover para baixo" disabled={isInputLocked} onClick={() => move(0, 1)} type="button">↓</button>
          <button aria-label="Mover para direita" disabled={isInputLocked} onClick={() => move(1, 0)} type="button">→</button>
        </div>
      </div>

      <div className="world-help">
        <span>W A S D</span> OU <span>↑ ↓ ← →</span> PARA SE MOVER
      </div>

      {activePanel && (
        <aside className="rpg-panel" aria-labelledby="rpg-panel-title" aria-modal="false" role="dialog">
          <header className="rpg-panel__header">
            <div>
              <small>MENU DE JORNADA</small>
              <h2 id="rpg-panel-title">{PANEL_TITLES[activePanel]}</h2>
            </div>
            <button aria-label="Fechar menu" onClick={() => setActivePanel(null)} type="button">×</button>
          </header>
          <div className="rpg-panel__body">
            {activePanel === 'character' && (
              <div className="rpg-character">
                <div className="rpg-character__portrait">✦</div>
                <div><strong>Viajante</strong><span>Aventureiro iniciante</span></div>
                <dl>
                  <div><dt>Nível</dt><dd>01</dd></div>
                  <div><dt>Experiência</dt><dd>0 / 100</dd></div>
                  <div><dt>Vida</dt><dd>100 / 100</dd></div>
                  <div><dt>Energia</dt><dd>40 / 40</dd></div>
                </dl>
              </div>
            )}
            {activePanel === 'inventory' && (
              <div className="rpg-empty-state"><span>◇</span><strong>Inventário vazio</strong><p>Os itens encontrados durante a jornada aparecerão aqui.</p></div>
            )}
            {activePanel === 'skills' && (
              <div className="rpg-empty-state"><span>✧</span><strong>Habilidades ainda desconhecidas</strong><p>Continue explorando para descobrir os poderes deste mundo.</p></div>
            )}
            {activePanel === 'journal' && (
              <article className="rpg-quest">
                <span>{questProgress.status === 'completed' ? 'MISSÃO CONCLUÍDA' : 'MISSÃO ATUAL · EXPLORAÇÃO'}</span>
                <h3>{FOREST_EXPLORATION_QUEST.title}</h3>
                <p>{FOREST_EXPLORATION_QUEST.description}</p>
                <ul className="rpg-quest__objectives">
                  {FOREST_EXPLORATION_QUEST.objectives.map((objective) => {
                    const completed = questProgress.objectives[objective.id] >= objective.requiredCount
                    return (
                      <li className={completed ? 'is-complete' : ''} key={objective.id}>
                        <span aria-hidden="true">{completed ? '✓' : '◇'}</span>
                        {objective.description}
                        <small>{Math.min(questProgress.objectives[objective.id], objective.requiredCount)} / {objective.requiredCount}</small>
                      </li>
                    )
                  })}
                </ul>
                {questProgress.status === 'completed' && <p className="rpg-quest__complete">Todas as etapas foram concluídas.</p>}
              </article>
            )}
            {activePanel === 'settings' && (
              <div className="rpg-settings">
                <div><span><strong>Áudio do jogo</strong><small>Controla o áudio do jogo</small></span>
                  <button aria-pressed={soundEnabled} className={soundEnabled ? 'is-on' : ''} onClick={() => setSoundEnabled((enabled) => !enabled)} type="button">{soundEnabled ? 'Ligado' : 'Desligado'}</button>
                </div>
                <p>O áudio será ativado quando a trilha sonora e os efeitos forem adicionados.</p>
              </div>
            )}
          </div>
          <footer className="rpg-panel__footer"><span>ESC</span> PARA FECHAR</footer>
        </aside>
      )}

      {isPaused && (
        <div className="rpg-pause-backdrop">
          <section aria-labelledby="rpg-pause-title" aria-modal="true" className="rpg-pause" role="dialog">
            <p>JORNADA EM PAUSA</p>
            <h2 id="rpg-pause-title">Respire, viajante.</h2>
            <span>{steps.toString().padStart(3, '0')} passos percorridos no Bosque do Limiar</span>
            <button onClick={() => setIsPaused(false)} type="button">RETOMAR JORNADA</button>
            <button className="rpg-pause__secondary" onClick={onReturn} type="button">VOLTAR AO MENU INICIAL</button>
          </section>
        </div>
      )}
    </main>
  )
}

export default WorldScene
