import { useState, useRef } from 'react'
import { Exercise, ExerciseSettings, Position } from '../types'
import { generateExercise } from '../lib/exercise'
import { playSequence, PlaybackController, initializeAudioContext } from '../lib/audio'

type ExerciseState = 'idle' | 'playing' | 'complete'

interface UseExerciseReturn {
  state: ExerciseState;
  exercise: Exercise | null;
  currentPosition: Position | null;
  start: () => void;
  replay: () => void;
  startNew: () => void;
}

export function useExercise(
  characters: string[],
  settings: ExerciseSettings
): UseExerciseReturn {
  const [state, setState] = useState<ExerciseState>('idle')
  const [exercise, setExercise] = useState<Exercise | null>(null)
  const [currentPosition, setCurrentPosition] = useState<Position | null>(null)
  const playbackControllerRef = useRef<PlaybackController | null>(null)

  const start = async (): Promise<void> => {
    await initializeAudioContext()

    const newExercise = generateExercise(characters, settings)
    setExercise(newExercise)
    setState('playing')
    setCurrentPosition({ groupIndex: 0, charIndex: 0 })

    const controller = playSequence(
      newExercise.groups,
      newExercise.settings,
      (groupIndex: number, charIndex: number) => {
        setCurrentPosition({ groupIndex, charIndex })
      }
    )

    playbackControllerRef.current = controller

    try {
      await controller.promise
      setState('complete')
      setCurrentPosition(null)
    } catch (error) {
      setState('idle')
      setCurrentPosition(null)
    }
  }

  const replay = (): void => {
    // Stub for Task 5
  }

  const startNew = (): void => {
    // Stub for Task 5
  }

  return {
    state,
    exercise,
    currentPosition,
    start,
    replay,
    startNew,
  }
}
