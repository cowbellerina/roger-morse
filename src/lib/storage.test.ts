import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import {saveSettings, loadSettings, StoredSettings, DEFAULT_SETTINGS} from './storage'

describe('Settings storage', () => {
  const STORAGE_KEY = 'morse-trainer-settings'

  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
  })

  it('saves and loads settings successfully (round-trip)', () => {
    const settings: StoredSettings = {
      trainingSetId: 'koch-2',
      wpm: 15,
      characterSpacing: 'Relaxed',
      groupSpacing: 'Tight',
      charactersPerGroup: 7,
      numberOfGroups: 30,
      prefix: 'ABC',
      suffix: '+',
      selectedCharacters: [],
      showExerciseDuringPlayback: true,
    }

    saveSettings(settings)
    const loaded = loadSettings()

    expect(loaded).toEqual(settings)
  })

  it('returns defaults when localStorage is empty', () => {
    const loaded = loadSettings()

    expect(loaded).toEqual(DEFAULT_SETTINGS);
  })

  it('returns all defaults when data is corrupted (invalid JSON)', () => {
    localStorage.setItem(STORAGE_KEY, 'not valid json{')

    const loaded = loadSettings()

    expect(loaded.trainingSetId).toBe('basic-vowels')
    expect(loaded.wpm).toBe(12)
  })
})
