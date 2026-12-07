import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { IsometricWorldScene } from './game/IsometricWorldScene'
import type { GridPosition } from './game/world-grid'

type PhaserWorldProps = {
  position: GridPosition
  isPaused: boolean
  soundEnabled: boolean
  onReady: () => void
}

function PhaserWorld({ position, isPaused, soundEnabled, onReady }: PhaserWorldProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)
  const latestPositionRef = useRef(position)
  const latestPausedRef = useRef(isPaused)
  const latestSoundEnabledRef = useRef(soundEnabled)
  const onReadyRef = useRef(onReady)

  useEffect(() => {
    latestPositionRef.current = position
    gameRef.current?.events.emit('world:set-position', position)
  }, [position])

  useEffect(() => {
    latestPausedRef.current = isPaused
    const game = gameRef.current
    if (!game) return
    if (isPaused) game.scene.pause('IsometricWorld')
    else game.scene.resume('IsometricWorld')
  }, [isPaused])

  useEffect(() => {
    latestSoundEnabledRef.current = soundEnabled
    if (gameRef.current) gameRef.current.sound.mute = !soundEnabled
  }, [soundEnabled])

  useEffect(() => {
    onReadyRef.current = onReady
  }, [onReady])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: host,
      backgroundColor: '#101923',
      pixelArt: true,
      roundPixels: true,
      scale: {
        mode: Phaser.Scale.RESIZE,
        width: 960,
        height: 600,
      },
      scene: [IsometricWorldScene],
    })

    gameRef.current = game
    game.events.once('world:ready', () => {
      game.events.emit('world:set-position', latestPositionRef.current)
      game.sound.mute = !latestSoundEnabledRef.current
      if (latestPausedRef.current) game.scene.pause('IsometricWorld')
      const canvas = game.canvas
      canvas.setAttribute('aria-label', 'Mapa isométrico interativo do Bosque do Limiar')
      canvas.setAttribute('role', 'img')
      canvas.setAttribute('tabindex', '0')
      onReadyRef.current()
    })

    return () => {
      game.events.removeAllListeners('world:ready')
      game.events.removeAllListeners('world:set-position')
      game.destroy(true)
      gameRef.current = null
    }
  }, [])

  return <div ref={hostRef} className="phaser-world" aria-label="Mundo isométrico renderizado pelo Phaser" />
}

export default PhaserWorld
