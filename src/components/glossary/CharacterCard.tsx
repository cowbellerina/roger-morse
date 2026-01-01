import { useState } from 'react'

interface CharacterCardProps {
  character: string;
  pattern: string;
  disabled?: boolean;
  onPlay: () => void;
}

function CharacterCard({ character, pattern, disabled = false, onPlay }: CharacterCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = (): void => {
    if (disabled) return;

    setIsFlipped(!isFlipped);
    onPlay();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      data-testid={`glossary-character-card-${character.toLowerCase()}`}
      className={`
        relative h-24 w-full rounded-lg border transition-all
        ${disabled
          ? 'opacity-30 cursor-not-allowed bg-bg-secondary border-border'
          : 'cursor-pointer bg-bg-secondary hover:bg-bg-tertiary border-border hover:border-accent'
        }
      `}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        {isFlipped ? (
          <span className="text-2xl font-mono text-accent animate-fade-in">
            {pattern}
          </span>
        ) : (
          <span className="text-2xl font-bold text-text-primary animate-fade-in">
            {character}
          </span>
        )}
      </div>
    </button>
  );
}

export default CharacterCard;
