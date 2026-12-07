import {
  type DialogueDefinition,
  validateDialogue,
} from './dialogue-runtime'

export const FOREST_GUIDE_DIALOGUE: DialogueDefinition = Object.freeze({
  id: 'forest-guide-introduction',
  startNodeId: 'greeting',
  nodes: Object.freeze([
    {
      id: 'greeting',
      speaker: 'GUARDIÃO DO BOSQUE',
      text: 'Viajante... faz tempo que alguém não percorre este caminho. O que deseja saber?',
      choices: Object.freeze([
        { id: 'identity', text: 'Quem é você?', nextNodeId: 'identity' },
        { id: 'landmark', text: 'O que há ao norte?', nextNodeId: 'landmark' },
        { id: 'farewell', text: 'Só estou de passagem.', nextNodeId: 'farewell' },
      ]),
    },
    {
      id: 'identity',
      speaker: 'GUARDIÃO DO BOSQUE',
      text: 'Sou apenas aquele que mantém as trilhas seguras. Este bosque guarda histórias que poucos ainda lembram.',
      nextNodeId: 'return-question',
    },
    {
      id: 'landmark',
      speaker: 'GUARDIÃO DO BOSQUE',
      text: 'Ao norte repousa um marco mais antigo que as trilhas. Dizem que ele reage à presença de quem busca seu próprio caminho.',
      nextNodeId: 'return-question',
    },
    {
      id: 'return-question',
      speaker: 'GUARDIÃO DO BOSQUE',
      text: 'Há mais alguma coisa que queira saber?',
      choices: Object.freeze([
        { id: 'ask-identity-again', text: 'Conte mais sobre você.', nextNodeId: 'identity' },
        { id: 'ask-landmark-again', text: 'Fale sobre o marco.', nextNodeId: 'landmark' },
        { id: 'leave', text: 'Até mais.', nextNodeId: 'farewell' },
      ]),
    },
    {
      id: 'farewell',
      speaker: 'GUARDIÃO DO BOSQUE',
      text: 'Siga com cuidado, viajante. O caminho sempre revela algo a quem sabe observar.',
    },
  ]),
})

export const DIALOGUES: Readonly<Record<string, DialogueDefinition>> = Object.freeze({
  [FOREST_GUIDE_DIALOGUE.id]: FOREST_GUIDE_DIALOGUE,
})

export function validateDialogueRegistry(): string[] {
  return Object.values(DIALOGUES).flatMap((dialogue) =>
    validateDialogue(dialogue).map((error) => `${dialogue.id}: ${error}`),
  )
}
