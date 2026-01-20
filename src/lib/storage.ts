import { ExerciseSettings } from '../types'

const STORAGE_KEY = 'morse-trainer-settings'

export interface StoredSettings extends ExerciseSettings {
  trainingSetId: string;
}

export const DEFAULT_SETTINGS: StoredSettings = {
  trainingSetId: 'basic-vowels',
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

export function saveSettings(settings: StoredSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch (error) {
    // Silent fail if localStorage is unavailable
  }
}

export function loadSettings(): StoredSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return { ...DEFAULT_SETTINGS }
    }

    const parsed = JSON.parse(stored)
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    }
  } catch (error) {
    return { ...DEFAULT_SETTINGS }
  }
}
