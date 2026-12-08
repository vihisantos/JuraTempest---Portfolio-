import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { IsometricWorldScene } from './game/IsometricWorldScene'
import { TempestCityScene } from './game/TempestCityScene'
import type { GridPosition } from './game/world-grid'

type PhaserWorldProps = {
  position: GridPosition
  region: 'forest' | 'tempest'
}

function PhaserWorld({ position, region }: PhaserWorldProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)
  const latestPositionRef = useRef(position)

  useEffect(() => {
    latestPositionRef.current = position
    gameRef.current?.events.emit('world:set-position', position)
  }, [position])

  useEffect(() => {
    if (!gameRef.current) return
    latestPositionRef.current = position
    gameRef.current.scene.start(region === 'forest' ? 'IsometricWorld' : 'TempestCity', { position: latestPositionRef.current })
  }, [region])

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
      scene: [IsometricWorldScene, TempestCityScene],
    })

    gameRef.current = game
    game.events.once('world:ready', () => {
      game.events.emit('world:set-position', latestPositionRef.current)
      const canvas = game.canvas
      canvas.setAttribute('aria-label', 'Mapa isométrico interativo do Bosque do Limiar')
      canvas.setAttribute('role', 'img')
      canvas.setAttribute('tabindex', '0')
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
