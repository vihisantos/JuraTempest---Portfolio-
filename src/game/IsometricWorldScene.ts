import Phaser from 'phaser'
import {
  ANCIENT_MARKER_POSITION,
  BLOCKED_TILES,
  START_POSITION,
  toIsometricPosition,
  type GridPosition,
} from './world-grid'
import {
  directionFromGridDelta,
  type IsometricDirection,
} from './character-direction'

const TILE_WIDTH = 64
const TILE_HEIGHT = 32
const MAP_BOUNDS = { width: 832, height: 520 }
const ORIGIN = { x: 416, y: 72 }
const DIRECTIONS: IsometricDirection[] = ['ne', 'se', 'sw', 'nw']

export class IsometricWorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Sprite
  private playerPosition: GridPosition = START_POSITION
  private facing: IsometricDirection = 'ne'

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
    this.load.spritesheet(
      'hero-adventurer',
      new URL('./assets/hero-adventurer.png', import.meta.url).href,
      { frameWidth: 32, frameHeight: 48 },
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
    this.drawAncientMarker()
    this.createPlayerAnimations()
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
      tree.fillTriangle(-22, 0, 22, 0, 0, -52)
      tree.fillStyle(0x709568, 1)
      tree.fillTriangle(-15, -20, 15, -20, 0, -61)
      tree.setPosition(x, y - 10)
      tree.setDepth(y + 10)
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

  private createPlayerAnimations(): void {
    DIRECTIONS.forEach((direction, row) => {
      const firstFrame = row * 4
      this.anims.create({
        key: `hero-idle-${direction}`,
        frames: this.anims.generateFrameNumbers('hero-adventurer', {
          frames: [firstFrame, firstFrame + 2],
        }),
        frameRate: 2,
        repeat: -1,
      })
      this.anims.create({
        key: `hero-walk-${direction}`,
        frames: this.anims.generateFrameNumbers('hero-adventurer', {
          frames: [firstFrame + 1, firstFrame + 2, firstFrame + 3, firstFrame + 2],
        }),
        frameRate: 9,
        repeat: -1,
      })
    })
  }

  private createPlayer(): void {
    const { x, y } = toIsometricPosition(
      START_POSITION,
      ORIGIN,
      TILE_WIDTH,
      TILE_HEIGHT,
    )
    this.player = this.add
      .sprite(x, y - 4, 'hero-adventurer', 0)
      .setOrigin(0.5, 0.9)
      .setScale(1.25)
      .setDepth(y + 1)
    this.player.play(`hero-idle-${this.facing}`)
  }

  private setPlayerPosition(position: GridPosition): void {
    if (!this.player) return

    const delta = {
      col: position.col - this.playerPosition.col,
      row: position.row - this.playerPosition.row,
    }
    const nextFacing = directionFromGridDelta(delta)
    if (nextFacing) {
      this.facing = nextFacing
      this.player.play(`hero-walk-${this.facing}`, true)
    }

    const { x, y } = toIsometricPosition(
      position,
      ORIGIN,
      TILE_WIDTH,
      TILE_HEIGHT,
    )
    this.tweens.killTweensOf(this.player)
    this.tweens.add({
      targets: this.player,
      x,
      y: y - 4,
      duration: 140,
      ease: 'Sine.easeOut',
      onUpdate: () => this.player.setDepth(y + 1),
      onComplete: () => this.player.play(`hero-idle-${this.facing}`, true),
    })
    this.playerPosition = position
  }

  private handleShutdown(): void {
    this.game.events.off('world:set-position', this.setPlayerPosition, this)
  }
}
