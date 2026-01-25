import { useState, useRef, useEffect } from 'react'
import { Exercise, ExerciseSettings, Position } from '../types'
import { generateExercise } from '../lib/exercise'
import { playSequence, PlaybackController, initializeAudioContext } from '../lib/audio'

type ExerciseState = 'idle' | 'playing' | 'complete'

interface UseExerciseReturn {
  state: ExerciseState;
  exercise: Exercise | null;
  currentPosition: Position | null;
  isReplayMode: boolean;
  isPaused: boolean;
  start: () => void;
  replay: () => void;
  startNew: () => void;
  back: () => void;
  togglePause: () => void;
}

export function useExercise(
  characters: string[],
  settings: ExerciseSettings
): UseExerciseReturn {
  const [state, setState] = useState<ExerciseState>('idle')
  const [exercise, setExercise] = useState<Exercise | null>(null)
  const [currentPosition, setCurrentPosition] = useState<Position | null>(null)
  const [isReplayMode, setIsReplayMode] = useState<boolean>(false)
  const [isPaused, setIsPaused] = useState<boolean>(false)
  const playbackControllerRef = useRef<PlaybackController | null>(null)

  const playExercise = async (exerciseToPlay: Exercise): Promise<void> => {
    await initializeAudioContext()

    setState('playing')
    setCurrentPosition({ groupIndex: 0, charIndex: 0 })

    const controller = playSequence(
      exerciseToPlay.groups,
      exerciseToPlay.settings,
      (groupIndex: number, charIndex: number) => {
        setCurrentPosition({ groupIndex, charIndex })
      }
    )

    playbackControllerRef.current = controller

    try {
      await controller.promise
      setState('complete')
      setCurrentPosition(null)
      setIsPaused(false)
    } catch (error) {
      setState('idle')
      setCurrentPosition(null)
      setIsPaused(false)
    }
  }

  const start = async (): Promise<void> => {
    setIsReplayMode(false)
    const newExercise = generateExercise(characters, settings)
    setExercise(newExercise)
    await playExercise(newExercise)
  }

  const replay = async (): Promise<void> => {
    if (!exercise) return
    setIsReplayMode(true)
    await playExercise(exercise)
  }

  const startNew = async (): Promise<void> => {
    setIsReplayMode(false)
    const newExercise = generateExercise(characters, settings)
    setExercise(newExercise)
    await playExercise(newExercise)
  }

  const back = (): void => {
    setState('idle')
    setCurrentPosition(null)
    setIsReplayMode(false)
    setIsPaused(false)
  }

  const togglePause = (): void => {
    if (state !== 'playing') return
    if (!playbackControllerRef.current) return

    if (isPaused) {
      playbackControllerRef.current.resume()
      setIsPaused(false)
    } else {
      playbackControllerRef.current.pause()
      setIsPaused(true)
    }
  }

  useEffect(() => {
    return () => {
      if (playbackControllerRef.current) {
        playbackControllerRef.current.stop()
      }
    }
  }, [])

  return {
    state,
    exercise,
    currentPosition,
    isReplayMode,
    isPaused,
    start,
    replay,
    startNew,
    back,
    togglePause,
  }
}
