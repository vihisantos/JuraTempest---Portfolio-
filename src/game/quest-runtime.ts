export type QuestObjective = Readonly<{
  id: string
  description: string
  eventId: string
  requiredCount: number
}>

export type QuestDefinition = Readonly<{
  id: string
  title: string
  description: string
  objectives: readonly QuestObjective[]
}>

export type QuestProgress = Readonly<{
  status: 'active' | 'completed'
  objectives: Readonly<Record<string, number>>
}>

export function createQuestProgress(quest: QuestDefinition): QuestProgress {
  return {
    status: 'active',
    objectives: Object.fromEntries(quest.objectives.map((objective) => [objective.id, 0])),
  }
}

export function recordQuestEvent(
  quest: QuestDefinition,
  progress: QuestProgress,
  eventId: string,
): QuestProgress {
  if (progress.status === 'completed') return progress
  const objective = quest.objectives.find((item) => item.eventId === eventId)
  if (!objective) return progress

  const currentCount = progress.objectives[objective.id] ?? 0
  if (currentCount >= objective.requiredCount) return progress

  const objectives = { ...progress.objectives, [objective.id]: currentCount + 1 }
  const completed = quest.objectives.every((item) => (objectives[item.id] ?? 0) >= item.requiredCount)
  return { status: completed ? 'completed' : 'active', objectives }
}
