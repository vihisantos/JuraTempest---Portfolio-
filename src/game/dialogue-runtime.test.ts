import { describe, expect, it } from 'vitest'
import {
  advanceDialogue,
  getDialogueNode,
  validateDialogue,
  type DialogueDefinition,
} from './dialogue-runtime'
import { FOREST_GUIDE_DIALOGUE, validateDialogueRegistry } from './dialogues'

describe('dialogue runtime', () => {
  it('loads the configured start node and resolves a selected branch', () => {
    const start = getDialogueNode(FOREST_GUIDE_DIALOGUE, 'greeting')
    expect(start?.speaker).toBe('GUARDIÃO DO BOSQUE')
    expect(advanceDialogue(FOREST_GUIDE_DIALOGUE, 'greeting', 'landmark')?.id).toBe('landmark')
  })

  it('advances linear nodes and ends at a terminal node', () => {
    expect(advanceDialogue(FOREST_GUIDE_DIALOGUE, 'identity')?.id).toBe('return-question')
    expect(advanceDialogue(FOREST_GUIDE_DIALOGUE, 'farewell')).toBeNull()
  })

  it('does not advance when a required choice is missing or unknown', () => {
    expect(advanceDialogue(FOREST_GUIDE_DIALOGUE, 'greeting')).toBeNull()
    expect(advanceDialogue(FOREST_GUIDE_DIALOGUE, 'greeting', 'unknown')).toBeNull()
  })

  it('reports missing start nodes, duplicate ids and invalid references', () => {
    const invalid: DialogueDefinition = {
      id: 'invalid',
      startNodeId: 'missing',
      nodes: [
        { id: 'same', speaker: 'NPC', text: 'Hello', nextNodeId: 'missing' },
        { id: 'same', speaker: 'NPC', text: 'Again' },
      ],
    }
    expect(validateDialogue(invalid)).toEqual(expect.arrayContaining([
      'Duplicate node id: same',
      'Missing start node: missing',
      'Node same points to missing node: missing',
    ]))
  })

  it('validates every dialogue in the content registry', () => {
    expect(validateDialogueRegistry()).toEqual([])
  })
})
