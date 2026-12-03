# TEMPEST: Another World — Game Design

## High concept

An isometric exploration RPG and personal portfolio experience inspired by the world and spirit of *That Time I Got Reincarnated as a Slime*. The player arrives in a small explorable area of Jura Tempest, meets its residents, completes discoveries, and gradually unlocks a record of the developer's skills, experience, and projects.

This is a personal fan project, not an official game or commercial adaptation.

## Experience pillars

1. **Explore:** a compact, handcrafted isometric world with readable landmarks.
2. **Meet:** memorable NPCs with expressive portraits, movement, and dialogue.
3. **Discover:** skills, projects, experience, and achievements appear as in-world records.
4. **Feel:** polished transitions, sound, particles, lighting, and responsive controls.
5. **Access:** visitors can inspect the portfolio directly without completing every quest.

## Perspective and art direction

- Isometric 2D/2.5D world.
- Pixel-art environment and props.
- Anime-inspired character portraits and selected character sprites.
- Deep blue, indigo, violet, and warm neutral accents.
- UI inspired by fantasy RPG menus, magic analysis panels, and quest journals.
- Clear contrast and restrained effects; readability takes priority over decoration.

## MVP location: Central Plaza

A single compact map containing:
- Arrival point / plaza.
- One recognizable landmark.
- A guide NPC.
- A path toward a locked or future region.
- Decorative environmental details.
- One clear point of interaction.

Do not build a large empty map. A small dense space is preferred.

## Player loop

1. Enter the world.
2. Learn movement and interaction.
3. Approach the guide NPC.
4. Read or skip the introduction.
5. Receive a main quest.
6. Visit a point of interest or open the developer record.
7. Complete the quest and unlock a small achievement.
8. Continue exploring or open the portfolio journal directly.

## Main systems

### Character
Player identity, movement, animation state, and profile presentation. Combat stats are not needed for MVP.

### World
Regions, map transitions, collision layers, interactable objects, camera, and ambient effects.

### NPC and dialogue
Data-driven characters, interaction radius, dialogue nodes, choices, and optional actions.

### Quest journal
Main/side quests, objective states, rewards, and completion history.

### Skills and codex
Technologies, competencies, education, and knowledge presented as discoverable entries. Avoid invented proficiency percentages.

### Portfolio records
Projects, responsibilities, stack, challenge, approach, outcome, screenshots, and external links. All factual content must be reviewed by the owner before publication.

### Inventory and achievements
Optional collectibles, discovered records, and milestones. Keep these lightweight until the core loop is stable.

### Save
Local progress and preferences, versioned and recoverable.

## Accessibility and usability

- Keyboard and pointer controls; touch support for web.
- Visible interaction hints.
- Skip dialogue and reduce/disable nonessential motion.
- Adjustable music and effects volume.
- Readable text sizes and contrast.
- A direct Portfolio/Journal entry point always available.
- Never make essential professional information dependent on a hidden easter egg.

## Out of scope for MVP

Combat, multiplayer, online accounts, backend services, procedural generation, large open world, voice acting, mobile native app, and full 3D rendering.

## Content integrity

All professional details, project descriptions, dates, metrics, and claims must be accurate and approved by the portfolio owner. All visual/audio assets must be original or used under a documented license.
