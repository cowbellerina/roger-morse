import { MORSE_CODE } from '../../lib/morse'
import { initializeAudioContext, playCharacter } from '../../lib/audio'
import CharacterCard from './CharacterCard'

interface CharacterGridProps {
  disabledCharacters: Set<string>;
}

const ALL_CHARACTERS = Object.keys(MORSE_CODE);

function CharacterGrid({ disabledCharacters }: CharacterGridProps) {
  const handlePlay = async (character: string): Promise<void> => {
    try {
      await initializeAudioContext();
      await playCharacter(character, 12);
    } catch (error) {
      // Silent fail - no error UI
    }
  };

  return (
    <div className="grid grid-cols-8 gap-4" data-testid="glossary-grid">
      {ALL_CHARACTERS.map((char) => (
        <CharacterCard
          key={char}
          character={char}
          pattern={MORSE_CODE[char]}
          disabled={disabledCharacters.has(char)}
          onPlay={() => handlePlay(char)}
        />
      ))}
    </div>
  );
}

export default CharacterGrid;
