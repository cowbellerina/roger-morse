import { useState, useEffect } from 'react'
import { SpacingLevel } from '../types'
import { loadSettings, saveSettings, StoredSettings } from '../lib/storage'

interface UseSettingsReturn {
  settings: StoredSettings;
  updateTrainingSet: (trainingSetId: string) => void;
  updateWpm: (wpm: number) => void;
  updateCharacterSpacing: (spacing: SpacingLevel) => void;
  updateGroupSpacing: (spacing: SpacingLevel) => void;
  updateCharactersPerGroup: (count: number) => void;
  updateNumberOfGroups: (count: number) => void;
  updatePrefix: (prefix: string) => void;
  updateSuffix: (suffix: string) => void;
  updateShowExerciseDuringPlayback: (show: boolean) => void;
}

export function useSettings(): UseSettingsReturn {
  const [settings, setSettings] = useState<StoredSettings>(() => loadSettings())

  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  const updateTrainingSet = (trainingSetId: string): void => {
    setSettings(prev => ({ ...prev, trainingSetId }))
  }

  const updateWpm = (wpm: number): void => {
    setSettings(prev => ({ ...prev, wpm }))
  }

  const updateCharacterSpacing = (characterSpacing: SpacingLevel): void => {
    setSettings(prev => ({ ...prev, characterSpacing }))
  }

  const updateGroupSpacing = (groupSpacing: SpacingLevel): void => {
    setSettings(prev => ({ ...prev, groupSpacing }))
  }

  const updateCharactersPerGroup = (charactersPerGroup: number): void => {
    setSettings(prev => ({ ...prev, charactersPerGroup }))
  }

  const updateNumberOfGroups = (numberOfGroups: number): void => {
    setSettings(prev => ({ ...prev, numberOfGroups }))
  }

  const updatePrefix = (prefix: string): void => {
    setSettings(prev => ({ ...prev, prefix }))
  }

  const updateSuffix = (suffix: string): void => {
    setSettings(prev => ({ ...prev, suffix }))
  }

  const updateShowExerciseDuringPlayback = (showExerciseDuringPlayback: boolean): void => {
    setSettings(prev => ({ ...prev, showExerciseDuringPlayback }))
  }

  return {
    settings,
    updateTrainingSet,
    updateWpm,
    updateCharacterSpacing,
    updateGroupSpacing,
    updateCharactersPerGroup,
    updateNumberOfGroups,
    updatePrefix,
    updateSuffix,
    updateShowExerciseDuringPlayback,
  }
}
