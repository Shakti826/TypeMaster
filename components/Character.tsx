
import React, { memo } from 'react';

interface CharacterProps {
  char: string;
  state: 'correct' | 'incorrect' | 'untyped';
  id: string;
}

const Character: React.FC<CharacterProps> = memo(({ char, state, id }) => {
  const getClassName = () => {
    if (state === 'untyped') {
      return 'text-gray-500';
    }
    if (state === 'correct') {
      return 'text-gray-200';
    }
    if (state === 'incorrect') {
      // If it's a space that is incorrect, give it a background color
      if (char === ' ') {
        return 'bg-red-500/50 rounded';
      }
      return 'text-red-500';
    }
    return '';
  };

  return (
    <span id={id} className={`${getClassName()} inline-block`}>
      {char}
    </span>
  );
});

export default Character;
