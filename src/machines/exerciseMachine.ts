import { setup, assign, fromCallback } from 'xstate'
import { Exercise, ExerciseSettings, Position } from '../types'
import { generateExercise } from '../lib/exercise'
import { playSequence, initializeAudioContext } from '../lib/audio'

type ExerciseMachineContext = {
  exercise: Exercise | null
  currentPosition: Position | null
  characters: string[]
  settings: ExerciseSettings
  error: string | null
}

type ExerciseMachineEvents =
  | { type: 'START' }
  | { type: 'REPLAY' }
  | { type: 'START_NEW' }
  | { type: 'BACK' }
  | { type: 'PLAYBACK_PROGRESS'; groupIndex: number; charIndex: number }
  | { type: 'PLAYBACK_COMPLETE' }
  | { type: 'PLAYBACK_ERROR'; error: string }

type ExerciseMachineInput = {
  characters: string[]
  settings: ExerciseSettings
}

export const exerciseMachine = setup({
  types: {
    context: {} as ExerciseMachineContext,
    events: {} as ExerciseMachineEvents,
    input: {} as ExerciseMachineInput,
  },
  guards: {},
  actions: {
    generateNewExercise: assign(({ context }) => ({
      exercise: generateExercise(context.characters, context.settings),
      currentPosition: { groupIndex: 0, charIndex: 0 },
      error: null,
    })),

    updateProgress: assign(({ event }) => {
      if (event.type !== 'PLAYBACK_PROGRESS') return {}
      return {
        currentPosition: {
          groupIndex: event.groupIndex,
          charIndex: event.charIndex,
        },
      }
    }),

    clearProgress: assign({
      currentPosition: null,
    }),

    setError: assign(({ event }) => ({
      error: event.type === 'PLAYBACK_ERROR' ? event.error : null,
    })),

    resetState: assign({
      exercise: null,
      currentPosition: null,
      error: null,
    }),
  },
  actors: {
    playAudioService: fromCallback(({ input, sendBack }) => {
      const { exercise, settings } = input as { exercise: Exercise; settings: ExerciseSettings }

      initializeAudioContext()
        .then(() => {
          const controller = playSequence(
            exercise.groups,
            settings,
            (groupIndex: number, charIndex: number) => {
              sendBack({ type: 'PLAYBACK_PROGRESS', groupIndex, charIndex })
            }
          )

          controller.promise
            .then(() => {
              sendBack({ type: 'PLAYBACK_COMPLETE' })
            })
            .catch((error) => {
              sendBack({ type: 'PLAYBACK_ERROR', error: error.message })
            })

          return () => {
            controller.stop()
          }
        })
        .catch((error) => {
          sendBack({ type: 'PLAYBACK_ERROR', error: error.message })
        })
    }),
  },
}).createMachine({
  id: 'exercise',
  initial: 'idle',
  context: ({ input }) => ({
    exercise: null,
    currentPosition: null,
    characters: input.characters,
    settings: input.settings,
    error: null,
  }),
  states: {
    idle: {
      entry: ['resetState'],
      on: {
        START: {
          target: 'playingFirst',
          actions: ['generateNewExercise'],
        },
      },
    },
    playingFirst: {
      tags: ['playing'],
      invoke: {
        src: 'playAudioService',
        input: ({ context }) => ({
          exercise: context.exercise!,
          settings: context.settings,
        }),
      },
      on: {
        PLAYBACK_PROGRESS: {
          actions: ['updateProgress'],
        },
        PLAYBACK_COMPLETE: {
          target: 'complete',
          actions: ['clearProgress'],
        },
        PLAYBACK_ERROR: {
          target: 'idle',
          actions: ['setError'],
        },
        BACK: 'idle',
      },
    },
    complete: {
      tags: ['showReview'],
      on: {
        REPLAY: 'replaying',
        START_NEW: {
          target: 'playingFirst',
          actions: ['generateNewExercise'],
        },
        BACK: 'idle',
      },
    },
    replaying: {
      tags: ['playing', 'showReview', 'isReplaying'],
      invoke: {
        src: 'playAudioService',
        input: ({ context }) => ({
          exercise: context.exercise!,
          settings: context.settings,
        }),
      },
      on: {
        PLAYBACK_PROGRESS: {
          actions: ['updateProgress'],
        },
        PLAYBACK_COMPLETE: {
          target: 'complete',
          actions: ['clearProgress'],
        },
        PLAYBACK_ERROR: {
          target: 'complete',
          actions: ['setError', 'clearProgress'],
        },
        BACK: 'idle',
      },
    },
  },
})
