import Phaser from 'phaser'
import {
  BLOCKED_TILES,
  START_POSITION,
  toIsometricPosition,
  type GridPosition,
} from './world-grid'

const TILE_WIDTH = 64
const TILE_HEIGHT = 32
const MAP_WIDTH = 13
const MAP_HEIGHT = 13
const ORIGIN = { x: 416, y: 72 }

const STONE_KEYS = new Set(
  Array.from({ length: 7 }, (_, index) => `6,${index + 2}`),
)

export class IsometricWorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Graphics

  constructor() {
    super('IsometricWorld')
  }

  create(): void {
    this.drawGround()
    this.drawTrees()
    this.drawAncientMarker()
    this.createPlayer()

    this.cameras.main.setBounds(0, 0, 832, 520)
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12)

    this.game.events.on('world:set-position', this.setPlayerPosition, this)
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.handleShutdown, this)
    this.game.events.emit('world:ready')
  }

  private drawGround(): void {
    const ground = this.add.graphics()

    for (let row = 0; row < MAP_HEIGHT; row += 1) {
      for (let col = 0; col < MAP_WIDTH; col += 1) {
        const { x, y } = toIsometricPosition({ col, row }, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
        const key = `${col},${row}`
        const isStone = STONE_KEYS.has(key)
        const isPath = col === 6 || row === 9 || (col >= 5 && col <= 7 && row >= 8)
        const color = isStone ? 0x71847a : isPath ? 0x927d5b : 0x527653

        ground.fillStyle(color, 1)
        ground.fillPoints([
          new Phaser.Math.Vector2(x, y - TILE_HEIGHT / 2),
          new Phaser.Math.Vector2(x + TILE_WIDTH / 2, y),
          new Phaser.Math.Vector2(x, y + TILE_HEIGHT / 2),
          new Phaser.Math.Vector2(x - TILE_WIDTH / 2, y),
        ], true)
        ground.lineStyle(1, 0x20372e, 0.45)
        ground.strokePoints([
          new Phaser.Math.Vector2(x, y - TILE_HEIGHT / 2),
          new Phaser.Math.Vector2(x + TILE_WIDTH / 2, y),
          new Phaser.Math.Vector2(x, y + TILE_HEIGHT / 2),
          new Phaser.Math.Vector2(x - TILE_WIDTH / 2, y),
        ], true)
      }
    }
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
      tree.setDepth(y)
    })
  }

  private drawAncientMarker(): void {
    const { x, y } = toIsometricPosition({ col: 6, row: 1 }, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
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
