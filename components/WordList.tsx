
import React, { useMemo } from 'react';
import Character from './Character';

interface WordListProps {
  words: string;
  userInput: string;
  children: React.ReactNode;
}

const WordList: React.FC<WordListProps> = ({ words, userInput, children }) => {
  const characters = useMemo(() => {
    return words.split('').map((char, index) => {
      let state: 'correct' | 'incorrect' | 'untyped' = 'untyped';

      if (index < userInput.length) {
        state = userInput[index] === char ? 'correct' : 'incorrect';
      }

      return { char, state };
    });
  }, [words, userInput]);

  return (
    <div 
      className="text-2xl md:text-3xl max-w-4xl leading-relaxed whitespace-pre-wrap break-words font-mono h-48 overflow-y-auto relative scrollbar-hide outline-none" 
      aria-label="Typing text"
    >
      {characters.map((data, index) => (
        <Character
          key={index}
          char={data.char}
          state={data.state}
          id={`char-${index}`}
        />
      ))}
      {children}
    </div>
  );
};

export default WordList;
