import { Exercise, ExerciseSettings } from '../types'

export function generateExercise(
  characters: string[],
  settings: ExerciseSettings
): Exercise {
  const groups: string[][] = []

  for (let g = 0; g < settings.numberOfGroups; g++) {
    const group: string[] = []
    for (let c = 0; c < settings.charactersPerGroup; c++) {
      const randomIndex = Math.floor(Math.random() * characters.length)
      group.push(characters[randomIndex])
    }
    groups.push(group)
  }

  return {
    groups,
    settings,
  }
}
