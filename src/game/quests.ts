import type { QuestDefinition } from './quest-runtime'

export const FOREST_EXPLORATION_QUEST: QuestDefinition = Object.freeze({
  id: 'forest-exploration',
  title: 'O Bosque do Limiar',
  description: 'Conheça o guardião e descubra o segredo do marco antigo.',
  objectives: Object.freeze([
    Object.freeze({ id: 'meet-the-guide', description: 'Converse com o Guardião do Bosque', eventId: 'talk-to-forest-guide', requiredCount: 1 }),
    Object.freeze({ id: 'learn-about-landmark', description: 'Pergunte sobre o marco ao norte', eventId: 'ask-about-landmark', requiredCount: 1 }),
    Object.freeze({ id: 'inspect-ancient-marker', description: 'Investigue o marco antigo', eventId: 'inspect-ancient-marker', requiredCount: 1 }),
  ]),
})
