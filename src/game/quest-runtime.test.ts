import { describe, expect, it } from 'vitest'
import { createQuestProgress, recordQuestEvent, type QuestDefinition } from './quest-runtime'
import { FOREST_EXPLORATION_QUEST } from './quests'

describe('quest runtime', () => {
  it('starts every objective at zero', () => {
    expect(createQuestProgress(FOREST_EXPLORATION_QUEST)).toEqual({
      status: 'active',
      objectives: { 'meet-the-guide': 0, 'learn-about-landmark': 0, 'inspect-ancient-marker': 0 },
    })
  })

  it('updates only the objective associated with an event', () => {
    const progress = recordQuestEvent(FOREST_EXPLORATION_QUEST, createQuestProgress(FOREST_EXPLORATION_QUEST), 'talk-to-forest-guide')
    expect(progress.status).toBe('active')
    expect(progress.objectives).toEqual({ 'meet-the-guide': 1, 'learn-about-landmark': 0, 'inspect-ancient-marker': 0 })
  })

  it('completes when every objective is fulfilled', () => {
    const metGuide = recordQuestEvent(FOREST_EXPLORATION_QUEST, createQuestProgress(FOREST_EXPLORATION_QUEST), 'talk-to-forest-guide')
    const learnedLandmark = recordQuestEvent(FOREST_EXPLORATION_QUEST, metGuide, 'ask-about-landmark')
    const completed = recordQuestEvent(FOREST_EXPLORATION_QUEST, learnedLandmark, 'inspect-ancient-marker')
    expect(completed.status).toBe('completed')
    expect(completed.objectives['learn-about-landmark']).toBe(1)
  })

  it('ignores unknown events and does not count a completed objective twice', () => {
    const initial = createQuestProgress(FOREST_EXPLORATION_QUEST)
    expect(recordQuestEvent(FOREST_EXPLORATION_QUEST, initial, 'unknown')).toBe(initial)
    const metGuide = recordQuestEvent(FOREST_EXPLORATION_QUEST, initial, 'talk-to-forest-guide')
    const repeated = recordQuestEvent(FOREST_EXPLORATION_QUEST, metGuide, 'talk-to-forest-guide')
    expect(repeated.objectives['meet-the-guide']).toBe(1)
  })

  it('does not change a completed quest', () => {
    const quest: QuestDefinition = { id: 'one', title: 'One', description: 'One', objectives: [{ id: 'a', description: 'A', eventId: 'done', requiredCount: 1 }] }
    const completed = recordQuestEvent(quest, createQuestProgress(quest), 'done')
    expect(recordQuestEvent(quest, completed, 'done')).toBe(completed)
  })
})
