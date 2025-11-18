
import React from 'react';
import { useEngine } from './hooks/useEngine';
import WordList from './components/WordList';
import Caret from './components/Caret';
import Results from './components/Results';
import Stats from './components/Stats';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  const {
    state,
    words,
    userInput,
    wpm,
    accuracy,
    timeLeft,
    errors,
    totalTyped,
    restartTest,
    duration,
    setDuration,
    wpmHistory,
    inputRef,
    handleInputChange,
    focusInput
  } = useEngine();

  return (
    <div 
      className="flex flex-col min-h-screen cursor-default"
      onClick={focusInput}
    >
      <input
        ref={inputRef}
        type="text"
        className="absolute opacity-0 z-[-1] top-0 left-0"
        value={userInput}
        onChange={handleInputChange}
        autoFocus
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />

      <Header duration={duration} setDuration={setDuration} onRestart={restartTest} />
      
      <main className="flex-grow flex flex-col items-center justify-center px-4 md:px-8 relative">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">
          {state !== 'finish' && <Stats wpm={wpm} accuracy={accuracy} timeLeft={timeLeft} />}
          
          <div
            className={`relative w-full transition-opacity duration-300 ${
              state === 'finish' ? 'opacity-0 pointer-events-none h-0' : 'opacity-100'
            }`}
          >
             {/* Container for WordList to ensure layout stability */}
             <div className="bg-gray-900 p-4 rounded-lg relative min-h-[12rem]" onClick={focusInput}>
                <WordList words={words} userInput={userInput}>
                  <Caret userInput={userInput} words={words} />
                </WordList>
             </div>
          </div>

          {state === 'finish' && (
            <div className="w-full animate-fade-in">
              <Results
                wpm={wpm}
                accuracy={accuracy}
                errors={errors}
                totalTyped={totalTyped}
                duration={duration}
                onRestart={restartTest}
                wpmHistory={wpmHistory}
              />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
