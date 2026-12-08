import Phaser from 'phaser'
import { CITY_ENTRY_POSITION } from './city-grid'
import { toIsometricPosition, type GridPosition } from './world-grid'

const TILE_WIDTH = 64
const TILE_HEIGHT = 32
const ORIGIN = { x: 480, y: 70 }

export class TempestCityScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Graphics
  constructor() { super('TempestCity') }

  create(data: { position?: GridPosition } = {}): void {
    this.cameras.main.setBackgroundColor('#17212b')
    this.drawPlaza(); this.drawGate(); this.drawBuildings()
    this.createPlayer(data.position ?? CITY_ENTRY_POSITION)
    this.cameras.main.setBounds(0, 0, 960, 600)
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12)
    this.game.events.on('world:set-position', this.setPlayerPosition, this)
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.game.events.off('world:set-position', this.setPlayerPosition, this))
    this.game.events.emit('world:ready')
  }

  private drawPlaza(): void {
    const g = this.add.graphics()
    for (let row = 0; row < 12; row += 1) for (let col = 0; col < 12; col += 1) {
      const { x, y } = toIsometricPosition({ col, row }, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
      const points = [
        new Phaser.Math.Vector2(x, y - 16),
        new Phaser.Math.Vector2(x + 32, y),
        new Phaser.Math.Vector2(x, y + 16),
        new Phaser.Math.Vector2(x - 32, y),
      ]
      g.fillStyle((row + col) % 2 === 0 ? 0x657b70 : 0x596f66, 1); g.fillPoints(points, true)
      g.lineStyle(1, 0x354a46, 0.35); g.strokePoints(points, true)
    }
  }

  private drawGate(): void {
    const { x, y } = toIsometricPosition({ col: 5, row: 1 }, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
    const g = this.add.graphics()
    g.fillStyle(0x4a3b35, 1); g.fillRect(-38, -86, 15, 86); g.fillRect(23, -86, 15, 86); g.fillRect(-38, -92, 76, 13)
    g.lineStyle(3, 0xd5b77e, 1); g.strokeRect(-38, -86, 76, 86); g.setPosition(x, y); g.setDepth(y + 2)
    this.add.text(x, y - 108, 'TEMPEST', { color: '#f4dfae', fontFamily: 'Georgia, serif', fontSize: '18px', stroke: '#101923', strokeThickness: 4 }).setOrigin(0.5).setDepth(y + 3)
  }

  private drawBuildings(): void {
    const buildings = [
      { col: 2, row: 2, wall: 0x8c5947, roof: 0x633f3d }, { col: 9, row: 2, wall: 0x8b7554, roof: 0x574b43 },
      { col: 2, row: 7, wall: 0x6e7770, roof: 0x46544f }, { col: 9, row: 7, wall: 0x8a6650, roof: 0x55433d },
    ]
    buildings.forEach(({ col, row, wall, roof }) => {
      const { x, y } = toIsometricPosition({ col, row }, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
      const h = this.add.graphics(); h.fillStyle(0x17211f, 0.35); h.fillEllipse(0, 0, 86, 20)
      h.fillStyle(wall, 1); h.fillRect(-28, -66, 56, 66); h.fillStyle(roof, 1); h.fillTriangle(-38, -66, 38, -66, 0, -108)
      h.lineStyle(2, 0xd5b77e, 0.75); h.strokeTriangle(-38, -66, 38, -66, 0, -108); h.fillStyle(0x2c2926, 1); h.fillRect(-7, -30, 14, 30)
      h.setPosition(x, y - 5); h.setDepth(y + 8)
    })
    const f = this.add.graphics(); f.fillStyle(0x344e55, 1); f.fillEllipse(0, 0, 58, 22); f.lineStyle(3, 0xd5b77e, 1); f.strokeEllipse(0, 0, 58, 22); f.fillStyle(0x9fc1c1, 1); f.fillEllipse(0, -8, 22, 10)
    const p = toIsometricPosition({ col: 6, row: 6 }, ORIGIN, TILE_WIDTH, TILE_HEIGHT); f.setPosition(p.x, p.y - 6); f.setDepth(p.y + 4)
  }

  private createPlayer(position: GridPosition): void {
    this.player = this.add.graphics(); this.player.fillStyle(0x0b1717, 0.35); this.player.fillEllipse(0, 0, 27, 9)
    this.player.fillStyle(0x8d3e48, 1); this.player.fillTriangle(-11, -18, 11, -18, 0, 4)
    this.player.fillStyle(0x334d5a, 1); this.player.fillRect(-7, -30, 14, 20); this.player.lineStyle(2, 0xd5b77e, 1); this.player.strokeRect(-7, -30, 14, 20)
    this.player.fillStyle(0xe2b68d, 1); this.player.fillCircle(0, -38, 8); this.player.fillStyle(0x493d43, 1); this.player.fillRect(-8, -45, 16, 7)
    this.setPlayerPosition(position)
  }

  private setPlayerPosition(position: GridPosition): void {
    if (!this.player) return
    const { x, y } = toIsometricPosition(position, ORIGIN, TILE_WIDTH, TILE_HEIGHT)
    this.tweens.add({ targets: this.player, x, y: y - 4, duration: 140, ease: 'Sine.easeOut', onUpdate: () => this.player.setDepth(y + 1) })
  }
}
