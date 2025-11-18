
import React from 'react';
import { RestartIcon } from './icons';

const TEST_DURATIONS = [15, 30, 60, 120];

interface HeaderProps {
  duration: number;
  setDuration: (duration: number) => void;
  onRestart: () => void;
}

const Header: React.FC<HeaderProps> = ({ duration, setDuration, onRestart }) => {
  return (
    <header className="w-full max-w-4xl mx-auto py-8 px-4 flex justify-between items-center z-10 relative">
       <h1 className="text-2xl font-bold text-gray-200 select-none">
        typing<span className="text-yellow-400">Test</span>
      </h1>
      <div className="flex items-center gap-4">
        <div className="flex gap-2 bg-gray-800 p-1 rounded-md">
          {TEST_DURATIONS.map((d) => (
            <button
              key={d}
              onClick={(e) => {
                  setDuration(d);
                  e.currentTarget.blur();
              }}
              className={`px-3 py-1 rounded-md text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
                duration === d ? 'bg-yellow-400 text-gray-900' : 'text-gray-400 hover:text-white'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <button
            onClick={(e) => {
                onRestart();
                e.currentTarget.blur();
            }}
            className="p-2 rounded-md bg-gray-800 hover:bg-yellow-400 text-gray-400 hover:text-gray-900 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            aria-label="Restart Test"
        >
            <RestartIcon className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
