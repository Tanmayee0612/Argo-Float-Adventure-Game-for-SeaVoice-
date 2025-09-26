import React, { useState } from 'react';
import { GameState } from '../types';
import { INITIAL_BATTERY, MAX_DEPTH } from '../constants';

interface ControlsProps {
  gameState: GameState;
  battery: number;
  depth: number;
  onDive: (depth: number) => void;
  onSurface: () => void;
  disabled?: boolean;
}

const BatteryIcon: React.FC<{ percentage: number }> = ({ percentage }) => {
  const color = percentage > 50 ? 'text-green-400' : percentage > 20 ? 'text-yellow-400' : 'text-red-500';

  return (
    <div className={`relative w-8 h-5 border-2 rounded ${color} border-current`}>
        <div className={`absolute top-0 left-0 h-full bg-current transition-all duration-300`} style={{ width: `${percentage}%` }}></div>
        <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-2 bg-current rounded-r"></div>
    </div>
  );
};


const Controls: React.FC<ControlsProps> = ({ gameState, battery, depth, onDive, onSurface, disabled = false }) => {
  const [targetDiveDepth, setTargetDiveDepth] = useState(500);
  const isDiveDisabled = disabled || gameState !== GameState.Idle;
  const isSurfaceDisabled = disabled || gameState !== GameState.Collecting;

  return (
    <div className={`w-full max-w-lg mx-auto bg-black/30 backdrop-blur-sm rounded-2xl p-4 shadow-2xl transition-opacity ${disabled ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}`}>
      <div className="flex justify-around items-center">
        {/* Status Section */}
        <div className="flex items-center space-x-6 text-white">
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-2">
                <BatteryIcon percentage={battery} />
                <span className="text-xl font-bold">{Math.round(battery)}%</span>
            </div>
            <span className="text-xs opacity-70">BATTERY</span>
          </div>
          <div className="flex flex-col items-center">
             <span className="text-xl font-bold">{Math.round(depth)}m</span>
             <span className="text-xs opacity-70">DEPTH</span>
          </div>
        </div>
        
        {/* Buttons Section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onDive(targetDiveDepth)}
            disabled={isDiveDisabled}
            className="px-8 py-3 bg-blue-500 text-white font-black text-lg rounded-full shadow-lg transform transition-all hover:scale-105 disabled:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          >
            DIVE
          </button>
          <button
            onClick={onSurface}
            disabled={isSurfaceDisabled}
            className="px-8 py-3 bg-teal-400 text-white font-black text-lg rounded-full shadow-lg transform transition-all hover:scale-105 disabled:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          >
            SURFACE
          </button>
        </div>
      </div>

      {/* Dynamic Interaction Area */}
      <div className="h-16 flex flex-col justify-center items-center mt-3 text-white">
        {gameState === GameState.Idle && !disabled && (
            <div className="w-full px-4">
                <label className="text-xs opacity-70 text-center block mb-1">SET TARGET DEPTH</label>
                <div className="flex items-center gap-4">
                    <input
                        type="range"
                        min="100"
                        max={MAX_DEPTH}
                        step="50"
                        value={targetDiveDepth}
                        onChange={(e) => setTargetDiveDepth(Number(e.target.value))}
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                    <span className="font-bold text-lg w-24 text-center bg-black/20 rounded-md py-1">{targetDiveDepth}m</span>
                </div>
            </div>
        )}
        {gameState === GameState.Traveling && (
            <div className="text-center">
                <p className="font-bold text-lg animate-pulse">Changing Location...</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default Controls;