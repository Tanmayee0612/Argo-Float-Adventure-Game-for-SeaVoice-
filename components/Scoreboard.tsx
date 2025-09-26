import React from 'react';

interface ScoreboardProps {
  score: number;
  dataCollected: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score, dataCollected }) => {
  return (
    <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-4 text-white shadow-lg space-y-2">
      <div>
        <span className="text-xs opacity-70 block">SCORE</span>
        <span className="text-3xl font-black">{score.toLocaleString()}</span>
      </div>
      <div>
        <span className="text-xs opacity-70 block">DATA COLLECTED</span>
        <span className="text-xl font-bold text-cyan-300">{Math.round(dataCollected)} units</span>
      </div>
    </div>
  );
};

export default Scoreboard;
