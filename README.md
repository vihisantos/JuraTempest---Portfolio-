# JuraTempest — Worktree Development

> **Status:** Phase 1 — React/Vite/TypeScript foundation and Phaser 4 isometric runtime prototype implemented; Tiled-authored maps and Tauri shell remain future work

## Stack
- **UI:** React + TypeScript
- **Build:** Vite
- **Game Runtime:** Phaser 4.2.1
- **Desktop:** Tauri 2 (future)
- **Testing:** Vitest, Playwright (future)

## Scripts
```bash
npm run dev       # Development server
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # ESLint
npm run format    # Prettier formatting
npm run test      # Run tests
npm run typecheck # TypeScript type checking
```

## Team
| Role / Function | Assignment |
|-----------------|------------|
| Product Owner | Usuário |
| Tech Lead | ChatGPT |
| Developer | OpenBot |
| QA Lead | Independent QA and release verification |
| Game Designer | Gameplay, levels, and visual direction |
| Narrative Designer | Lore, campaign, and dialogue |
| Researcher | Reusable skill: `.agents/skills/researcher/SKILL.md` |

## Phase 0 — Foundation
- [x] React/Vite/TypeScript workspace
- [x] Lint, typecheck, Vitest, CI
- [ ] Phaser integration and lifecycle
- [ ] Tauri 2 shell and security baseline
