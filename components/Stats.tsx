
import React from 'react';

interface StatsProps {
  wpm: number;
  accuracy: number;
  timeLeft: number;
}

const Stats: React.FC<StatsProps> = ({ wpm, accuracy, timeLeft }) => {
  return (
    <div className="flex items-center justify-center gap-8 md:gap-16 text-yellow-400 w-full max-w-4xl mx-auto">
      <div className="flex flex-col items-center">
        <span className="text-4xl md:text-5xl font-bold">{timeLeft}</span>
        <span className="text-sm text-gray-400">seconds</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-4xl md:text-5xl font-bold">{wpm}</span>
        <span className="text-sm text-gray-400">wpm</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-4xl md:text-5xl font-bold">{accuracy}</span>
        <span className="text-sm text-gray-400">% acc</span>
      </div>
    </div>
  );
};

export default Stats;
