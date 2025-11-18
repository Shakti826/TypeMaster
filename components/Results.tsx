
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { RestartIcon } from './icons';

interface ResultsProps {
  wpm: number;
  accuracy: number;
  errors: number;
  totalTyped: number;
  duration: number;
  onRestart: () => void;
  wpmHistory: { time: number; wpm: number }[];
}

const Results: React.FC<ResultsProps> = ({ wpm, accuracy, errors, totalTyped, duration, onRestart, wpmHistory }) => {
  const correctChars = totalTyped - errors;
  
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8 p-8 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-4xl font-bold text-yellow-400">Results</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center w-full">
        <div className="p-4 bg-gray-700 rounded-md">
          <p className="text-gray-400 text-sm">WPM</p>
          <p className="text-3xl font-bold text-yellow-400">{wpm}</p>
        </div>
        <div className="p-4 bg-gray-700 rounded-md">
          <p className="text-gray-400 text-sm">Accuracy</p>
          <p className="text-3xl font-bold">{accuracy}%</p>
        </div>
        <div className="p-4 bg-gray-700 rounded-md">
          <p className="text-gray-400 text-sm">Characters</p>
          <p className="text-3xl font-bold">
            <span className="text-green-500">{correctChars}</span>/
            <span className="text-red-500">{errors}</span>/
            <span>{totalTyped}</span>
          </p>
        </div>
         <div className="p-4 bg-gray-700 rounded-md">
          <p className="text-gray-400 text-sm">Test Time</p>
          <p className="text-3xl font-bold">{duration}s</p>
        </div>
      </div>
      <div className="w-full h-64 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={wpmHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="time" stroke="#A0AEC0" unit="s" />
            <YAxis stroke="#A0AEC0" />
            <Tooltip
              contentStyle={{ backgroundColor: '#2D3748', border: 'none' }}
              labelStyle={{ color: '#F7B731' }}
            />
            <Line type="monotone" dataKey="wpm" stroke="#F7B731" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <button
        onClick={onRestart}
        className="mt-6 p-3 rounded-full bg-gray-700 hover:bg-yellow-400 text-gray-300 hover:text-gray-900 transition-colors duration-200"
        aria-label="Restart Test"
      >
        <RestartIcon className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Results;
