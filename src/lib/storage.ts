import { ExerciseSettings } from '../types'

const STORAGE_KEY = 'morse-trainer-settings'

export interface StoredSettings extends ExerciseSettings {
  trainingSetId: string;
}

const DEFAULT_SETTINGS: StoredSettings = {
  trainingSetId: 'basic-vowels',
  wpm: 60,
  characterSpacing: 'Normal',
  groupSpacing: 'Normal',
  charactersPerGroup: 5,
  numberOfGroups: 20,
  prefix: '',
  suffix: '',
  selectedCharacters: [],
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

    if (!isValidSettings(parsed)) {
      return { ...DEFAULT_SETTINGS }
    }

    return parsed
  } catch (error) {
    return { ...DEFAULT_SETTINGS }
  }
}

function isValidSettings(data: unknown): data is StoredSettings {
  if (typeof data !== 'object' || data === null) {
    return false
  }

  const settings = data as Record<string, unknown>

  return (
    typeof settings.trainingSetId === 'string' &&
    typeof settings.wpm === 'number' &&
    settings.wpm >= 10 &&
    settings.wpm <= 100 &&
    typeof settings.characterSpacing === 'string' &&
    ['Tight', 'Normal', 'Relaxed', 'Very Relaxed'].includes(settings.characterSpacing as string) &&
    typeof settings.groupSpacing === 'string' &&
    ['Tight', 'Normal', 'Relaxed', 'Very Relaxed'].includes(settings.groupSpacing as string) &&
    typeof settings.charactersPerGroup === 'number' &&
    settings.charactersPerGroup >= 1 &&
    settings.charactersPerGroup <= 10 &&
    typeof settings.numberOfGroups === 'number' &&
    settings.numberOfGroups >= 1 &&
    settings.numberOfGroups <= 50 &&
    typeof settings.prefix === 'string' &&
    settings.prefix.length <= 5 &&
    typeof settings.suffix === 'string' &&
    settings.suffix.length <= 5 &&
    Array.isArray(settings.selectedCharacters)
  )
}
