import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { saveSettings, loadSettings, StoredSettings } from './storage'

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
      wpm: 80,
      characterSpacing: 'Relaxed',
      groupSpacing: 'Tight',
      charactersPerGroup: 7,
      numberOfGroups: 30,
      prefix: 'ABC',
      suffix: '+',
      selectedCharacters: [],
    }

    saveSettings(settings)
    const loaded = loadSettings()

    expect(loaded).toEqual(settings)
  })

  it('returns defaults when localStorage is empty', () => {
    const loaded = loadSettings()

    expect(loaded.trainingSetId).toBe('basic-vowels')
    expect(loaded.wpm).toBe(60)
    expect(loaded.characterSpacing).toBe('Normal')
    expect(loaded.groupSpacing).toBe('Normal')
    expect(loaded.charactersPerGroup).toBe(5)
    expect(loaded.numberOfGroups).toBe(20)
    expect(loaded.prefix).toBe('')
    expect(loaded.suffix).toBe('')
  })

  it('returns all defaults when data is corrupted (invalid JSON)', () => {
    localStorage.setItem(STORAGE_KEY, 'not valid json{')

    const loaded = loadSettings()

    expect(loaded.trainingSetId).toBe('basic-vowels')
    expect(loaded.wpm).toBe(60)
  })

  it('returns all defaults when data structure is invalid (missing fields)', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ wpm: 80 }))

    const loaded = loadSettings()

    expect(loaded.trainingSetId).toBe('basic-vowels')
    expect(loaded.wpm).toBe(60)
  })

  it('returns all defaults when wpm is out of range', () => {
    const invalid: StoredSettings = {
      trainingSetId: 'koch-1',
      wpm: 200,
      characterSpacing: 'Normal',
      groupSpacing: 'Normal',
      charactersPerGroup: 5,
      numberOfGroups: 20,
      prefix: '',
      suffix: '',
      selectedCharacters: [],
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(invalid))

    const loaded = loadSettings()

    expect(loaded.wpm).toBe(60)
  })

  it('returns all defaults when spacing value is invalid', () => {
    const invalid = {
      trainingSetId: 'koch-1',
      wpm: 60,
      characterSpacing: 'SuperFast',
      groupSpacing: 'Normal',
      charactersPerGroup: 5,
      numberOfGroups: 20,
      prefix: '',
      suffix: '',
      selectedCharacters: [],
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(invalid))

    const loaded = loadSettings()

    expect(loaded.characterSpacing).toBe('Normal')
  })

  it('returns all defaults when prefix is too long', () => {
    const invalid: StoredSettings = {
      trainingSetId: 'koch-1',
      wpm: 60,
      characterSpacing: 'Normal',
      groupSpacing: 'Normal',
      charactersPerGroup: 5,
      numberOfGroups: 20,
      prefix: 'ABCDEF',
      suffix: '',
      selectedCharacters: [],
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(invalid))

    const loaded = loadSettings()

    expect(loaded.prefix).toBe('')
  })
})
