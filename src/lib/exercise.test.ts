import { describe, it, expect } from 'vitest'
import { generateExercise } from './exercise'
import { ExerciseSettings } from '../types'

describe('Exercise generation', () => {
  const baseSettings: ExerciseSettings = {
    wpm: 12,
    characterSpacing: 'Normal',
    groupSpacing: 'Normal',
    charactersPerGroup: 5,
    numberOfGroups: 20,
    prefix: '',
    suffix: '',
    selectedCharacters: [],
    showExerciseDuringPlayback: false,
  }

  it('generates correct number of groups', () => {
    const characters = ['A', 'E', 'I', 'O', 'U']
    const settings = { ...baseSettings, numberOfGroups: 10 }

    const exercise = generateExercise(characters, settings)

    expect(exercise.groups).toHaveLength(10)
  })

  it('generates correct group sizes', () => {
    const characters = ['A', 'E', 'I', 'O', 'U']
    const settings = { ...baseSettings, charactersPerGroup: 7, numberOfGroups: 5 }

    const exercise = generateExercise(characters, settings)

    exercise.groups.forEach(group => {
      expect(group).toHaveLength(7)
    })
  })

  it('only uses characters from provided set', () => {
    const characters = ['K', 'M']
    const settings = { ...baseSettings, charactersPerGroup: 5, numberOfGroups: 10 }

    const exercise = generateExercise(characters, settings)

    exercise.groups.forEach(group => {
      group.forEach(char => {
        expect(characters).toContain(char)
      })
    })
  })

  it('handles single character set with repetition', () => {
    const characters = ['A']
    const settings = { ...baseSettings, charactersPerGroup: 5, numberOfGroups: 3 }

    const exercise = generateExercise(characters, settings)

    expect(exercise.groups).toHaveLength(3)
    exercise.groups.forEach(group => {
      expect(group).toHaveLength(5)
      group.forEach(char => {
        expect(char).toBe('A')
      })
    })
  })
})
