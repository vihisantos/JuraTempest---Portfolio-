import forestMap from './maps/forest.json'

export type GridPosition = Readonly<{ col: number; row: number }>
export type GridDelta = Readonly<{ col: number; row: number }>

type TiledObject = {
  properties?: Array<{ name: string; value: string | number | boolean }>
}
type TiledLayer = {
  name: string
  type: string
  objects?: TiledObject[]
}
type TiledMap = { layers: TiledLayer[] }

export const GRID_SIZE = 40
export const START_POSITION: GridPosition = Object.freeze({ col: 5, row: 23 })
export const ROAD_SIGN_POSITION: GridPosition = Object.freeze({ col: 35, row: 10 })

const tiledMap = forestMap as unknown as TiledMap
const objectsLayer = tiledMap.layers.find(
  (layer) => layer.type === 'objectgroup' && layer.name === 'Objects',
)
const mapObjects = objectsLayer?.objects ?? []

function propertyValue(object: TiledObject, name: string) {
  return object.properties?.find((property) => property.name === name)?.value
}

function positionFromObject(object: TiledObject): GridPosition {
  return {
    col: Number(propertyValue(object, 'col')),
    row: Number(propertyValue(object, 'row')),
  }
}

export const BLOCKED_TILES: readonly GridPosition[] = Object.freeze(
  mapObjects
    .filter(
      (object) =>
        propertyValue(object, 'kind') === 'tree' &&
        propertyValue(object, 'blocksMovement') === true,
    )
    .map(positionFromObject),
)

const ancientMarker = mapObjects.find(
  (object) => propertyValue(object, 'kind') === 'ancient-marker',
)

export const ANCIENT_MARKER_POSITION: GridPosition = Object.freeze(
  ancientMarker ? positionFromObject(ancientMarker) : { col: 6, row: 1 },
)

const blockedKeys = new Set(BLOCKED_TILES.map(({ col, row }) => `${col},${row}`))

export function isWalkable(position: GridPosition): boolean {
  return (
    position.col >= 0 &&
    position.row >= 0 &&
    position.col < GRID_SIZE &&
    position.row < GRID_SIZE &&
    !blockedKeys.has(`${position.col},${position.row}`)
  )
}

export function moveOnGrid(
  current: GridPosition,
  delta: GridDelta,
): GridPosition | null {
  if (Math.abs(delta.col) + Math.abs(delta.row) !== 1) return null

  const next = { col: current.col + delta.col, row: current.row + delta.row }
  return isWalkable(next) ? next : null
}

export function toIsometricPosition(
  position: GridPosition,
  origin = { x: 1280, y: 72 },
  tileWidth = 64,
  tileHeight = 32,
): { x: number; y: number } {
  return {
    x: origin.x + (position.col - position.row) * (tileWidth / 2),
    y: origin.y + (position.col + position.row) * (tileHeight / 2),
  }
}
