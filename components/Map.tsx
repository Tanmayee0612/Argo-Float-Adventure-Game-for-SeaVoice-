import React from 'react';
import { GameState } from '../types';
import { MAX_DEPTH } from '../constants';

interface MapProps {
  depth: number;
  gameState: GameState;
}

const FloatIcon = () => (
    <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg filter">
        <path d="M30 80C30 80 49 63.913 49 46.5C49 29.087 30 0 30 0C30 0 11 29.087 11 46.5C11 63.913 30 80 30 80Z" fill="#FFC700"/>
        <circle cx="30" cy="48" r="19" fill="#FDB813"/>
        <path d="M30 46C37.732 46 44 40.1797 44 32.5C44 24.8203 37.732 19 30 19C22.268 19 16 24.8203 16 32.5C16 40.1797 22.268 46 30 46Z" fill="#4A4A4A"/>
        <rect x="28" y="10" width="4" height="10" rx="2" fill="#A8A8A8"/>
        <circle cx="30" cy="32" r="8" fill="#2ECC71"/>
        <circle cx="30" cy="32" r="5" fill="#28B463"/>
    </svg>
);

const Bubbles = () => (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => {
            const style = {
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 10 + 5}px`,
                height: `${Math.random() * 10 + 5}px`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 10 + 5}s`,
            };
            return <div key={i} className="bubble" style={style} />;
        })}
    </div>
);

const CuteFish = ({ color = 'bg-orange-400', secondaryColor = 'border-l-orange-500' }) => (
    <div className="relative w-10 h-6 filter drop-shadow">
        <div className={`w-8 h-6 ${color} rounded-full`}></div>
        <div className={`absolute top-1/2 -right-1 -translate-y-1/2 w-0 h-0
            border-t-[10px] border-t-transparent
            border-b-[10px] border-b-transparent
            border-l-[12px] ${secondaryColor}`}>
        </div>
        <div className="absolute top-2 left-5 w-2 h-2 bg-white rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-black rounded-full"></div>
        </div>
    </div>
);

const CuteJellyfish = () => (
    <div className="relative w-10 h-16 filter drop-shadow">
        <div className="w-10 h-6 bg-pink-300/80 backdrop-blur-sm rounded-t-full border-b-2 border-pink-400/80"></div>
        <div className="absolute top-3 left-2 w-1 h-1 bg-pink-600 rounded-full"></div>
        <div className="absolute top-3 right-2 w-1 h-1 bg-pink-600 rounded-full"></div>
        <div className="absolute top-6 left-2 w-px h-8 bg-pink-200/70 animate-sway animation-delay-[-0.1s]"></div>
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-px h-10 bg-pink-200/70 animate-sway"></div>
        <div className="absolute top-6 right-2 w-px h-8 bg-pink-200/70 animate-sway animation-delay-[-0.2s]"></div>
    </div>
);

const CuteAnglerFish = () => (
     <div className="relative w-14 h-10 filter drop-shadow">
        <div className="w-12 h-10 bg-gray-700 rounded-full"></div>
        <div className="absolute top-3 left-3 w-3 h-3 bg-white rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
        </div>
        <div className="absolute -top-6 left-8 w-px h-8 bg-yellow-200/50 transform -rotate-12">
            <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-yellow-300 rounded-full animate-pulse shadow-[0_0_8px_3px_rgba(253,240,138,0.7)]"></div>
        </div>
        <div className="absolute top-6 left-4 w-4 h-0 border-t-2 border-gray-400 rounded-full"></div>
    </div>
);

const Kelp = ({ height = 'h-24' }) => (
    <div className={`relative ${height} w-4 animate-sway filter drop-shadow-sm`} style={{transformOrigin: 'bottom center'}}>
        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-green-700 to-green-500 rounded-t-md opacity-90"></div>
    </div>
);

const SeaAnemone = () => (
    <div className="relative w-12 h-8 filter drop-shadow-sm">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-4 bg-pink-400 rounded-t-lg"></div>
        <div className="absolute -top-2 left-2 w-2 h-6 bg-pink-300 rounded-full animate-sway-slow animation-delay-[-0.2s]" style={{transformOrigin: 'bottom center'}}></div>
        <div className="absolute top-0 left-5 w-2 h-5 bg-pink-300 rounded-full animate-sway-slow" style={{transformOrigin: 'bottom center'}}></div>
        <div className="absolute -top-2 left-8 w-2 h-6 bg-pink-300 rounded-full animate-sway-slow animation-delay-[-0.4s]" style={{transformOrigin: 'bottom center'}}></div>
    </div>
);


const seaCreatures = [
  { id: 'fish1', Component: () => <CuteFish color="bg-orange-400" secondaryColor="border-l-orange-500" />, minDepth: 0, maxDepth: 600, count: 3, speed: [12, 18] },
  { id: 'fish2', Component: () => <CuteFish color="bg-blue-400" secondaryColor="border-l-blue-500" />, minDepth: 100, maxDepth: 800, count: 2, speed: [15, 20] },
  { id: 'jelly', Component: CuteJellyfish, minDepth: 400, maxDepth: 1500, count: 4, speed: [25, 35] },
  { id: 'angler', Component: CuteAnglerFish, minDepth: 1200, maxDepth: 2000, count: 2, speed: [18, 28] },
];

const seaPlants = [
    { id: 'kelp1', Component: () => <Kelp height="h-32" />, minDepth: 0, maxDepth: 1000, count: 8 },
    { id: 'kelp2', Component: () => <Kelp height="h-24" />, minDepth: 0, maxDepth: 1200, count: 12 },
    { id: 'anemone1', Component: SeaAnemone, minDepth: 200, maxDepth: 1500, count: 7 },
];

const SeaLife = ({ depth }: { depth: number }) => {
    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            {seaCreatures.map(creature => {
                const isVisible = depth >= creature.minDepth && depth <= creature.maxDepth;
                const depthSlowdownFactor = (depth / MAX_DEPTH) * 2;

                return Array.from({ length: creature.count }).map((_, i) => {
                  const baseDuration = Math.random() * (creature.speed[1] - creature.speed[0]) + creature.speed[0];
                  const duration = baseDuration * (1 + depthSlowdownFactor);
                  const fromLeft = Math.random() > 0.5;

                  const isJelly = creature.id === 'jelly';
                  const wobbleAnimationName = isJelly ? 'swim-lifelike-jelly' : 'swim-lifelike-movement';
                  const wobbleDuration = isJelly ? Math.random() * 4 + 3 : Math.random() * 5 + 4;
                  
                  return (
                    <div 
                        key={`${creature.id}-${i}`}
                        className={`absolute transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                        style={{
                            top: `${Math.random() * 90 + 5}%`,
                            animation: `${fromLeft ? 'swim-across-left' : 'swim-across-right'} ${duration}s linear infinite`,
                            animationDelay: `-${Math.random() * duration}s`,
                        }}
                    >
                        <div 
                            style={{
                                animation: `${wobbleAnimationName} ${wobbleDuration}s ease-in-out infinite`,
                                animationDelay: `-${Math.random() * wobbleDuration}s`,
                                transform: fromLeft ? 'none' : 'scaleX(-1)', // Handle direction flip
                            }}
                        >
                          <creature.Component />
                        </div>
                    </div>
                  )
                });
            })}
        </div>
    );
};

const Seabed = ({ depth }: { depth: number }) => {
    return (
        <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden pointer-events-none z-[5]">
             {/* Sand/floor effect */}
            <div className="absolute bottom-[-20px] left-0 w-full h-24 bg-gradient-to-t from-indigo-900/40 via-indigo-800/20 to-transparent"></div>
            {seaPlants.map(plant => {
                const isVisible = depth >= plant.minDepth && depth <= plant.maxDepth;
                return Array.from({ length: plant.count }).map((_, i) => (
                     <div 
                        key={`${plant.id}-${i}`}
                        className={`absolute bottom-0 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                        style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random()}s` }}
                    >
                        <plant.Component />
                    </div>
                ));
            })}
        </div>
    );
};


const Map: React.FC<MapProps> = ({ depth, gameState }) => {
  // Calculate vertical position. Starts at 5%, goes down to 90%.
  const topPosition = 5 + (depth / MAX_DEPTH) * 85;
  const isBobbing = gameState === GameState.Idle || gameState === GameState.Collecting;

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-cyan-400 via-blue-600 to-indigo-900 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[6%] bg-cyan-300/50"></div>
        <Bubbles />
      </div>
      <div 
        className="absolute top-0 left-0 w-full h-full bg-black transition-opacity duration-1000 pointer-events-none"
        style={{ opacity: (depth / MAX_DEPTH) * 0.85 }}
      ></div>

      <SeaLife depth={depth} />
      <Seabed depth={depth} />
      
      <div
        className="absolute left-1/2 transition-all duration-1000 ease-in-out z-10"
        style={{
          top: `${topPosition}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className={isBobbing ? 'animate-bob' : ''}>
            <FloatIcon />
        </div>
      </div>
      <style>{`
        @keyframes rise {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100vh);
            opacity: 0;
          }
        }
        .bubble {
          position: absolute;
          bottom: -20px;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          animation: rise infinite ease-in;
        }

        @keyframes bob {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
        }
        .animate-bob {
            animation: bob 3s ease-in-out infinite;
        }
        
        @keyframes sway {
            0%, 100% { transform: rotate(-5deg); }
            50% { transform: rotate(5deg); }
        }
        .animate-sway {
            animation: sway 4s ease-in-out infinite;
        }

        @keyframes sway-slow {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
        }
        .animate-sway-slow {
            animation: sway-slow 6s ease-in-out infinite;
        }

        /* New animations for smoother, more lifelike movement */
        @keyframes swim-across-left {
          from { left: -150px; }
          to { left: 100vw; }
        }
        @keyframes swim-across-right {
          from { left: 100vw; }
          to { left: -150px; }
        }
        @keyframes swim-lifelike-movement {
          0% { transform: translateY(0px) rotate(2deg); }
          25% { transform: translateY(-8px) rotate(-3deg); }
          50% { transform: translateY(5px) rotate(4deg); }
          75% { transform: translateY(-5px) rotate(-1deg); }
          100% { transform: translateY(0px) rotate(2deg); }
        }
        /* Jellyfish have more of an up/down pulse */
        @keyframes swim-lifelike-jelly {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
      `}</style>
    </>
  );
};

export default Map;