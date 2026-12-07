# Tiled map authoring

## Open the forest map

1. Open Tiled and choose **File → Open File**.
2. Open `src/game/maps/forest.json`.
3. Keep the map orientation **Isometric**, map size **13 × 13**, and tile size **64 × 32**.
4. Edit the `Ground` tile layer with the adjacent `forest-tiles.svg` tileset.
5. Add or move trees in the `Objects` object layer. Each tree must have the custom properties:
   - `kind` (string): `tree`
   - `col` (int) and `row` (int): logical grid coordinate
   - `blocksMovement` (bool): `true`
6. Keep the ancient landmark as an object with `kind = ancient-marker` and valid `col` / `row` coordinates.
7. Export as **JSON** and preserve the filename `forest.json`.

## Runtime contract

- Phaser loads the JSON map and its SVG tileset as bundled Vite assets.
- Phaser renders the `Ground` tile layer.
- The game derives blocked movement cells and the landmark position from the `Objects` layer.
- The player start position remains game configuration in `world-grid.ts`; it must stay on a walkable tile.
- Do not rename `Ground`, `Objects`, `forest-tiles`, or the tileset image without updating the runtime references.
