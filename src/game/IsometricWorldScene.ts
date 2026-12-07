import Phaser from 'phaser'
import { FOREST_DECORATIONS } from './forest-decoration'
import { FOREST_NPCS } from './forest-npcs'
import {
  ANCIENT_MARKER_POSITION,
  BLOCKED_TILES,
  ROAD_SIGN_POSITION,
  START_POSITION,
  toIsometricPosition,
  type GridPosition,
} from './world-grid'

const TILE_WIDTH = 64
const TILE_HEIGHT = 32
const MAP_SIZE = 40
const MAP_BOUNDS = { width: MAP_SIZE * 64, height: MAP_SIZE * 40 }
const ORIGIN = { x: MAP_SIZE * 32, y: 72 }

export class IsometricWorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Graphics

  constructor() {
    super('IsometricWorld')
  }

  preload(): void {
    this.load.tilemapTiledJSON(
      'forest-map',
      new URL('./maps/forest.json', import.meta.url).href,
    )
    this.load.image(
      'forest-tiles',
      new URL('./maps/forest-tiles.png', import.meta.url).href,
    )
  }

  create(): void {
    const map = this.make.tilemap({ key: 'forest-map' })
    const tileset = map.addTilesetImage('forest-tiles', 'forest-tiles')

    if (!tileset) {
      throw new Error('Não foi possível carregar o tileset do Bosque do Limiar.')
    }

    const ground = map.createLayer('Ground', tileset, 0, ORIGIN.y)
    if (!ground) {
      throw new Error('A camada Ground não foi encontrada no mapa Tiled.')
    }

    ground.setDepth(0)
    this.drawTrees()
    this.drawForestDetails()
    this.drawForestNpcs()
    this.drawAncientMarker()
    this.drawRoadSign()
    this.createPlayer()

    this.cameras.main.setBounds(0, 0, MAP_BOUNDS.width, MAP_BOUNDS.height)
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12)

    this.game.events.on('world:set-position', this.setPlayerPosition, this)
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.handleShutdown, this)
    this.game.events.emit('world:ready')
  }

  private drawTrees(): void {
    BLOCKED_TILES.forEach((tile) => {
      const { x, y } = toIsometricPosition(tile, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
      const tree = this.add.graphics()
      tree.fillStyle(0x594638, 1)
      tree.fillRect(-4, -2, 8, 26)
      tree.fillStyle(0x315b46, 1)
      tree.fillTriangle(-26, 0, 26, 0, 0, -58)
      tree.fillStyle(0x709568, 1)
      tree.fillTriangle(-22, -17, 22, -17, 0, -70)
      tree.fillTriangle(-15, -34, 15, -34, 0, -82)
      tree.setPosition(x, y - 10)
      tree.setDepth(y + 10)
    })
  }

  private drawForestDetails(): void {
    FOREST_DECORATIONS.forEach((decoration) => {
      const { x, y } = toIsometricPosition(decoration, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
      const detail = this.add.graphics()

      if (decoration.kind === 'flower') {
        detail.fillStyle(0x8eaf79, 1)
        detail.fillEllipse(-3, 0, 8, 4)
        detail.fillEllipse(4, 2, 7, 4)
        detail.fillStyle(decoration.variant === 0 ? 0xe8c98b : 0xb9a6cf, 1)
        detail.fillCircle(0, -3, 2)
      } else if (decoration.kind === 'fern') {
        detail.lineStyle(2, 0x709568, 1)
        detail.lineBetween(0, 2, 0, -8)
        detail.lineBetween(0, -3, -6, -7)
        detail.lineBetween(0, -5, 6, -10)
        detail.lineBetween(0, 0, 6, -3)
        detail.lineBetween(0, -1, -5, -3)
      } else {
        detail.fillStyle(0x52645d, 1)
        detail.fillEllipse(0, 0, 13, 7)
        detail.fillStyle(0x87958a, 1)
        detail.fillEllipse(-2, -2, 6, 3)
      }

      detail.setPosition(x, y - 2)
      detail.setDepth(y + 2)
    })
  }

  private drawForestNpcs(): void {
    FOREST_NPCS.forEach((npc) => {
      const { x, y } = toIsometricPosition(npc.position, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
      const character = this.add.graphics()
      character.fillStyle(0x0b1717, 0.38)
      character.fillEllipse(0, 0, 28, 9)
      character.fillStyle(0x344e46, 1)
      character.fillTriangle(-12, -19, 12, -19, 0, 5)
      character.fillStyle(0x9b7955, 1)
      character.fillRect(-8, -34, 16, 20)
      character.lineStyle(2, 0xd9c28e, 1)
      character.strokeRect(-8, -34, 16, 20)
      character.fillStyle(0xd9b98c, 1)
      character.fillCircle(0, -42, 8)
      character.fillStyle(0x4b5147, 1)
      character.fillEllipse(0, -48, 19, 9)
      character.fillStyle(0xe8c98b, 1)
      character.fillTriangle(0, -61, -4, -54, 4, -54)
      character.setPosition(x, y - 4)
      character.setDepth(y + 3)

      this.add.text(x, y - 70, npc.name, {
        color: '#f2dfbd',
        fontFamily: 'Georgia, serif',
        fontSize: '11px',
        stroke: '#101923',
        strokeThickness: 3,
      }).setOrigin(0.5).setDepth(y + 4)
    })
  }

  private drawAncientMarker(): void {
    const { x, y } = toIsometricPosition(
      ANCIENT_MARKER_POSITION,
      ORIGIN,
      TILE_WIDTH,
      TILE_HEIGHT,
    )
    const marker = this.add.graphics()
    marker.fillStyle(0x7c9a86, 1)
    marker.fillTriangle(0, -42, -16, 0, 16, 0)
    marker.lineStyle(2, 0xe8c98b, 1)
    marker.strokeTriangle(0, -42, -16, 0, 16, 0)
    marker.fillStyle(0xf5e5b8, 1)
    marker.fillCircle(0, -22, 5)
    marker.setPosition(x, y - 12)
    marker.setDepth(y)
  }

  private drawRoadSign(): void {
    const { x, y } = toIsometricPosition(ROAD_SIGN_POSITION, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
    const sign = this.add.graphics()
    sign.fillStyle(0x594638, 1); sign.fillRect(-2, -20, 4, 30)
    sign.fillStyle(0x8f7048, 1); sign.fillRoundedRect(-27, -39, 54, 19, 3)
    sign.lineStyle(2, 0xe8c98b, 1); sign.strokeRoundedRect(-27, -39, 54, 19, 3)
    sign.fillStyle(0xf5e5b8, 1); sign.fillTriangle(19, -29, 10, -34, 10, -24)
    sign.setPosition(x, y - 5); sign.setDepth(y + 5)
    this.add.text(x - 5, y - 35, 'TEMPEST', { color: '#fff0c9', fontFamily: 'Georgia, serif', fontSize: '8px', fontStyle: 'bold' }).setOrigin(0.5).setDepth(y + 6)
  }

  private createPlayer(): void {
    this.player = this.add.graphics()
    this.player.fillStyle(0x0b1717, 0.35)
    this.player.fillEllipse(0, 0, 27, 9)
    this.player.fillStyle(0x8d3e48, 1)
    this.player.fillTriangle(-11, -18, 11, -18, 0, 4)
    this.player.fillStyle(0x334d5a, 1)
    this.player.fillRect(-7, -30, 14, 20)
    this.player.lineStyle(2, 0xd5b77e, 1)
    this.player.strokeRect(-7, -30, 14, 20)
    this.player.fillStyle(0xe2b68d, 1)
    this.player.fillCircle(0, -38, 8)
    this.player.fillStyle(0x493d43, 1)
    this.player.fillRect(-8, -45, 16, 7)
    this.setPlayerPosition(START_POSITION)
  }

  private setPlayerPosition(position: GridPosition): void {
    if (!this.player) return

    const { x, y } = toIsometricPosition(position, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
    this.tweens.add({
      targets: this.player,
      x,
      y: y - 4,
      duration: 140,
      ease: 'Sine.easeOut',
      onUpdate: () => this.player.setDepth(y + 1),
    })
  }

  private handleShutdown(): void {
    this.game.events.off('world:set-position', this.setPlayerPosition, this)
  }
}
