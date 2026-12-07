export type DialogueChoice = Readonly<{
  id: string
  text: string
  nextNodeId: string
}>

export type DialogueNode = Readonly<{
  id: string
  speaker: string
  text: string
  nextNodeId?: string
  choices?: readonly DialogueChoice[]
}>

export type DialogueDefinition = Readonly<{
  id: string
  startNodeId: string
  nodes: readonly DialogueNode[]
}>

export type DialogueSession = Readonly<{
  dialogueId: string
  nodeId: string
}>

export function getDialogueNode(
  dialogue: DialogueDefinition,
  nodeId: string,
): DialogueNode | undefined {
  return dialogue.nodes.find((node) => node.id === nodeId)
}

export function advanceDialogue(
  dialogue: DialogueDefinition,
  nodeId: string,
  choiceId?: string,
): DialogueNode | null {
  const currentNode = getDialogueNode(dialogue, nodeId)
  if (!currentNode) return null

  const nextNodeId = currentNode.choices?.length
    ? currentNode.choices.find((choice) => choice.id === choiceId)?.nextNodeId
    : currentNode.nextNodeId

  if (!nextNodeId) return null
  return getDialogueNode(dialogue, nextNodeId) ?? null
}

export function validateDialogue(dialogue: DialogueDefinition): string[] {
  const errors: string[] = []
  const nodeIds = new Set<string>()

  for (const node of dialogue.nodes) {
    if (nodeIds.has(node.id)) errors.push(`Duplicate node id: ${node.id}`)
    nodeIds.add(node.id)
  }

  if (!nodeIds.has(dialogue.startNodeId)) {
    errors.push(`Missing start node: ${dialogue.startNodeId}`)
  }

  for (const node of dialogue.nodes) {
    if (node.nextNodeId && !nodeIds.has(node.nextNodeId)) {
      errors.push(`Node ${node.id} points to missing node: ${node.nextNodeId}`)
    }

    const choiceIds = new Set<string>()
    for (const choice of node.choices ?? []) {
      if (choiceIds.has(choice.id)) errors.push(`Duplicate choice id in ${node.id}: ${choice.id}`)
      choiceIds.add(choice.id)
      if (!nodeIds.has(choice.nextNodeId)) {
        errors.push(`Choice ${choice.id} in ${node.id} points to missing node: ${choice.nextNodeId}`)
      }
    }
  }

  return errors
}
