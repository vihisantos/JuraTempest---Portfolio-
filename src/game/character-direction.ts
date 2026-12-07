export type IsometricDirection = 'ne' | 'se' | 'sw' | 'nw'

export function directionFromGridDelta(
  delta: Readonly<{ col: number; row: number }>,
): IsometricDirection | null {
  if (Math.abs(delta.col) + Math.abs(delta.row) !== 1) return null

  const screenX = delta.col - delta.row
  const screenY = delta.col + delta.row

  if (screenX === 0 && screenY === 0) return null

  if (screenX > 0 && screenY < 0) return 'ne'
  if (screenX > 0 && screenY > 0) return 'se'
  if (screenX < 0 && screenY > 0) return 'sw'
  if (screenX < 0 && screenY < 0) return 'nw'

  return null
}
