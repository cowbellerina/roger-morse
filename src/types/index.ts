export type SpacingLevel = 'Tight' | 'Normal' | 'Relaxed' | 'Very Relaxed';

export interface MorseCharacter {
  character: string;
  pattern: string;
}

export interface TrainingSet {
  id: string;
  name: string;
  characters: string[];
}

export interface ExerciseSettings {
  wpm: number;
  characterSpacing: SpacingLevel;
  groupSpacing: SpacingLevel;
  charactersPerGroup: number;
  numberOfGroups: number;
  prefix: string;
  suffix: string;
  selectedCharacters: string[];
}

export interface Exercise {
  groups: string[][];
  settings: ExerciseSettings;
}

export interface Position {
  groupIndex: number;
  charIndex: number;
}
