import { ExerciseSettings, SpacingLevel } from '../types'
import { getMorsePattern } from './morse'

const FREQUENCY = 700;
const ATTACK_RELEASE_TIME = 0.005;

let audioContext: AudioContext | null = null;

export async function initializeAudioContext(): Promise<void> {
  if (audioContext) return;

  audioContext = new AudioContext();

  if (audioContext.state === 'suspended') {
    await audioContext.resume();
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function calculateDitDuration(wpm: number): number {
  return 1200 / wpm;
}

export function getSpacingMultiplier(level: SpacingLevel): number {
  const multipliers: Record<SpacingLevel, number> = {
    'Tight': 1.0,
    'Normal': 1.5,
    'Relaxed': 2.5,
    'Very Relaxed': 4.0,
  };
  return multipliers[level];
}

async function playTone(durationMs: number): Promise<void> {
  if (!audioContext) {
    throw new Error('Audio context not initialized');
  }

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = FREQUENCY;
  oscillator.type = 'sine';

  const now = audioContext.currentTime;
  const durationSec = durationMs / 1000;

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(1, now + ATTACK_RELEASE_TIME);
  gainNode.gain.setValueAtTime(1, now + durationSec - ATTACK_RELEASE_TIME);
  gainNode.gain.linearRampToValueAtTime(0, now + durationSec);

  oscillator.start(now);
  oscillator.stop(now + durationSec);

  await sleep(durationMs);
}

export async function playDit(wpm: number): Promise<void> {
  const duration = calculateDitDuration(wpm);
  await playTone(duration);
}

export async function playDah(wpm: number): Promise<void> {
  const duration = calculateDitDuration(wpm) * 3;
  await playTone(duration);
}

export async function playCharacter(char: string, wpm: number): Promise<void> {
  const pattern = getMorsePattern(char);
  if (!pattern) return;

  const ditDuration = calculateDitDuration(wpm);

  for (let i = 0; i < pattern.length; i++) {
    const symbol = pattern[i];

    if (symbol === '·') {
      await playDit(wpm);
    } else if (symbol === '−') {
      await playDah(wpm);
    }

    if (i < pattern.length - 1) {
      await sleep(ditDuration);
    }
  }
}

export interface PlaybackController {
  stop: () => void;
  pause: () => void;
  resume: () => void;
  isPaused: () => boolean;
  promise: Promise<void>;
}

export function playSequence(
  groups: string[][],
  settings: ExerciseSettings,
  onProgress?: (groupIndex: number, charIndex: number) => void
): PlaybackController {
  let shouldStop = false;
  let isPausedRef = false;

  const checkPause = async (): Promise<void> => {
    while (isPausedRef) {
      await sleep(50);
      if (shouldStop) return;
    }
  };

  const promise = (async () => {
    if (!audioContext) {
      throw new Error('Audio context not initialized');
    }

    const ditDuration = calculateDitDuration(settings.wpm);
    const charGap = ditDuration * 3 * getSpacingMultiplier(settings.characterSpacing);
    const groupGap = ditDuration * 7 * getSpacingMultiplier(settings.groupSpacing);

    if (settings.prefix) {
      for (const char of settings.prefix) {
        if (shouldStop) return;
        await checkPause();
        await playCharacter(char, settings.wpm);
        await sleep(charGap);
      }
      await sleep(groupGap);
    }

    for (let g = 0; g < groups.length; g++) {
      if (shouldStop) return;
      await checkPause();

      const group = groups[g];
      for (let c = 0; c < group.length; c++) {
        if (shouldStop) return;
        await checkPause();

        onProgress?.(g, c);

        await playCharacter(group[c], settings.wpm);

        if (c < group.length - 1) {
          await sleep(charGap);
        }
      }

      if (g < groups.length - 1) {
        await sleep(groupGap);
        await checkPause();
      }
    }

    if (settings.suffix) {
      await sleep(groupGap);
      for (const char of settings.suffix) {
        if (shouldStop) return;
        await checkPause();
        await playCharacter(char, settings.wpm);
        await sleep(charGap);
      }
    }
  })();

  return {
    stop: () => { shouldStop = true; },
    pause: () => { isPausedRef = true; },
    resume: () => { isPausedRef = false; },
    isPaused: () => isPausedRef,
    promise,
  };
}
