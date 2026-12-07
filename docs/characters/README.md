# Hero sprite sheet

`hero-adventurer.png` is the original pixel-art sprite sheet used by the Phaser player.

- Canvas: 128 × 192 pixels
- Frame size: 32 × 48 pixels
- Layout: 4 columns × 4 rows
- Row order: north-east, south-east, south-west, north-west
- Column order: idle pose, walk frame A, transition pose, walk frame B
- Phaser uses two idle frames and three walk poses per direction.
- Keep transparent pixels and nearest-neighbor rendering; do not smooth or resample the sheet.

The movement grid is cardinal in Tiled coordinates, which projects to four diagonal screen directions on the isometric map. `character-direction.ts` owns that conversion and is covered by unit tests.
