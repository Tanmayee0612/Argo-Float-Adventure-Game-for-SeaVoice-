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

const SunlightRays = () => (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-8 h-screen bg-cyan-200/10 transform -skew-x-12 animate-sway-slow animation-delay-[-2s]"></div>
        <div className="absolute top-0 left-1/2 w-12 h-screen bg-cyan-200/10 transform -skew-x-12 animate-sway animation-delay-[-4s]"></div>
        <div className="absolute top-0 left-3/4 w-6 h-screen bg-cyan-200/10 transform -skew-x-12 animate-sway-slow"></div>
    </div>
);


const Bubbles = () => (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => {
            const size = Math.random() * 10 + 5;
            const style = {
                left: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${Math.random() * 10 + 8}s`,
            };
            return <div key={i} className="bubble"><div className="bubble-inner" style={{animationDelay: `${Math.random() * 2}s`}}></div></div>;
        })}
    </div>
);

const FloatBubbles = ({ isMoving }: { isMoving: boolean }) => {
    if (!isMoving) return null;

    return (
        <div className="absolute top-1/2 left-1/2 w-24 h-32 -translate-x-1/2 -translate-y-1/2 scale-50 pointer-events-none">
            {Array.from({ length: 12 }).map((_, i) => {
                const size = Math.random() * 8 + 3;
                const style = {
                    left: `${Math.random() * 70 + 15}%`,
                    width: `${size}px`,
                    height: `${size}px`,
                    animationDelay: `${Math.random() * 1.5}s`,
                    animationDuration: `${Math.random() * 2 + 1.5}s`,
                };
                return <div key={i} className="float-bubble" style={style}></div>;
            })}
        </div>
    );
};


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

const CuteSeaTurtle = () => (
    <div className="relative w-16 h-12 filter drop-shadow">
        <div className="absolute top-2 left-2 w-12 h-8 bg-green-600 rounded-full"></div>
        <div className="absolute top-4 -left-1 w-5 h-5 bg-green-500 rounded-full"></div>
        <div className="absolute top-5 left-1 w-1.5 h-1.5 bg-black rounded-full"></div>
        <div className="absolute top-0 left-4 w-10 h-10 bg-green-800 rounded-t-full rounded-b-lg border-2 border-green-900"></div>
        <div className="absolute top-2 left-0 w-6 h-3 bg-green-500 rounded-full transform -rotate-45 animate-sway animation-delay-[-0.5s]"></div>
        <div className="absolute top-2 right-0 w-6 h-3 bg-green-500 rounded-full transform rotate-45 animate-sway"></div>
    </div>
);

const CuteSeahorse = () => (
    <div className="relative w-8 h-12 filter drop-shadow animate-sway-slow">
        <div className="absolute top-2 left-2 w-5 h-10 bg-yellow-500 rounded-t-full rounded-br-full"></div>
        <div className="absolute top-0 left-0 w-4 h-4 bg-yellow-500 rounded-full"></div>
        <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-black rounded-full"></div>
        <div className="absolute bottom-0 left-4 w-3 h-5 bg-yellow-500 rounded-bl-full rounded-tl-full border-l-2 border-yellow-600"></div>
    </div>
);

const CuteCrab = () => (
    <div className="relative w-12 h-8 filter drop-shadow-sm">
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-10 h-6 bg-red-500 rounded-lg"></div>
        <div className="absolute top-0 left-3 w-1.5 h-3 bg-red-400 rounded-t-full"></div>
        <div className="absolute -top-1 left-2.5 w-1 h-1 bg-white rounded-full"><div className="w-0.5 h-0.5 bg-black rounded-full"></div></div>
        <div className="absolute top-0 right-3 w-1.5 h-3 bg-red-400 rounded-t-full"></div>
        <div className="absolute -top-1 right-2.5 w-1 h-1 bg-white rounded-full"><div className="w-0.5 h-0.5 bg-black rounded-full"></div></div>
        <div className="absolute top-2 -left-2 w-4 h-3 bg-red-500 rounded-l-full transform rotate-12"></div>
        <div className="absolute top-2 -right-2 w-4 h-3 bg-red-500 rounded-r-full transform -rotate-12"></div>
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
  { id: 'fish1', Component: () => <CuteFish color="bg-orange-400" secondaryColor="border-l-orange-500" />, minDepth: 0, maxDepth: 600, count: 3, speed: [1, 2] },
  { id: 'fish2', Component: () => <CuteFish color="bg-blue-400" secondaryColor="border-l-blue-500" />, minDepth: 100, maxDepth: 800, count: 2, speed: [0.8, 1.5] },
  { id: 'jelly', Component: CuteJellyfish, minDepth: 400, maxDepth: 1500, count: 4, speed: [0.3, 0.8] },
  { id: 'angler', Component: CuteAnglerFish, minDepth: 1200, maxDepth: 2000, count: 2, speed: [0.5, 1] },
  { id: 'turtle', Component: CuteSeaTurtle, minDepth: 50, maxDepth: 700, count: 1, speed: [0.4, 0.8] },
  { id: 'seahorse', Component: CuteSeahorse, minDepth: 200, maxDepth: 900, count: 3, speed: [0.1, 0.3] },
];

const seaPlants = [
    { id: 'kelp1', Component: () => <Kelp height="h-32" />, minDepth: 0, maxDepth: 1000, count: 8 },
    { id: 'kelp2', Component: () => <Kelp height="h-24" />, minDepth: 0, maxDepth: 1200, count: 12 },
    { id: 'anemone1', Component: SeaAnemone, minDepth: 200, maxDepth: 1500, count: 7 },
];

const seaFloorCreatures = [
    // FIX: Wrap CuteCrab in an arrow function to ensure a consistent component signature and prevent a type error.
    { id: 'crab', Component: () => <CuteCrab />, minDepth: 500, maxDepth: 2000, count: 5 },
];

interface CreatureInstance {
    id: string;
    Component: () => JSX.Element;
    x: number;
    y: number; // percentage
    speedX: number;
    phase: number;
    amplitude: number;
    frequency: number;
    rotation: number;
    minDepth: number;
    maxDepth: number;
}

const SeaLife = ({ depth }: { depth: number }) => {
    // Fix: Explicitly type the state. Initializing with `[]` caused TypeScript to infer
    // the type as `never[]`, leading to an error when updating the state.
    const [creatureInstances, setCreatureInstances] = React.useState<CreatureInstance[]>([]);

    React.useEffect(() => {
        const instances = seaCreatures.flatMap(creature => 
            Array.from({ length: creature.count }).map((_, i) => {
                const fromLeft = Math.random() > 0.5;
                const speed = Math.random() * (creature.speed[1] - creature.speed[0]) + creature.speed[0];
                return {
                    id: `${creature.id}-${i}`,
                    Component: creature.Component,
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * 90 + 5, // percentage
                    speedX: (fromLeft ? 1 : -1) * speed,
                    phase: Math.random() * Math.PI * 2,
                    amplitude: Math.random() * 15 + 5,
                    frequency: Math.random() * 0.05 + 0.02,
                    rotation: Math.random() * 10 - 5,
                    minDepth: creature.minDepth,
                    maxDepth: creature.maxDepth,
                };
            })
        );
        setCreatureInstances(instances);
    }, []);

    const animationFrameRef = React.useRef<number>();

    const animate = React.useCallback(() => {
        setCreatureInstances(prevInstances => 
            prevInstances.map(instance => {
                const depthSlowdownFactor = 1.0 - (depth / MAX_DEPTH) * 0.85;
                let newX = instance.x + instance.speedX * depthSlowdownFactor;

                // Screen wrapping logic
                const creatureWidth = 100;
                if (instance.speedX > 0 && newX > window.innerWidth + creatureWidth) {
                    newX = -creatureWidth;
                    instance.y = Math.random() * 90 + 5;
                } else if (instance.speedX < 0 && newX < -creatureWidth) {
                    newX = window.innerWidth + creatureWidth;
                    instance.y = Math.random() * 90 + 5;
                }
                
                return {
                    ...instance,
                    x: newX,
                    phase: instance.phase + (instance.frequency * depthSlowdownFactor),
                };
            })
        );
        animationFrameRef.current = requestAnimationFrame(animate);
    }, [depth]);

    React.useEffect(() => {
        animationFrameRef.current = requestAnimationFrame(animate);
        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [animate]);

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            {creatureInstances.map(instance => {
                const isVisible = depth >= instance.minDepth && depth <= instance.maxDepth;
                const yOffset = Math.sin(instance.phase) * instance.amplitude;
                const rotation = Math.sin(instance.phase * 0.5) * instance.rotation;

                return (
                    <div
                        key={instance.id}
                        className={`absolute transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                        style={{
                            top: `${instance.y}%`,
                            left: 0,
                            willChange: 'transform',
                            transform: `translateX(${instance.x}px) translateY(${yOffset}px) rotate(${rotation}deg) scaleX(${instance.speedX > 0 ? 1 : -1})`,
                        }}
                    >
                        <instance.Component />
                    </div>
                );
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
             {seaFloorCreatures.map(creature => {
                const isVisible = depth >= creature.minDepth && depth <= creature.maxDepth;
                return Array.from({ length: creature.count }).map((_, i) => (
                    <div
                        key={`${creature.id}-${i}`}
                        className={`absolute bottom-2 animate-scuttle transition-opacity duration-1000 ${isVisible ? 'opacity-90' : 'opacity-0'}`}
                        style={{
                            animationDuration: `${Math.random() * 10 + 15}s`,
                            animationDelay: `${Math.random() * 15}s`,
                        }}
                    >
                        <creature.Component />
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
  const isMoving = gameState === GameState.Diving || gameState === GameState.Surfacing;

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-sky-300 via-cyan-600 to-indigo-900 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[6%] bg-sky-200/50"></div>
        <SunlightRays />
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
        <FloatBubbles isMoving={isMoving} />
      </div>
      <style>{`
        .bubble {
          position: absolute;
          bottom: -30px;
          border-radius: 50%;
          animation: rise infinite ease-in;
          transform: translateX(0);
        }
        .bubble-inner {
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.1));
            border-radius: 50%;
            animation: wobble 2s ease-in-out infinite;
        }

        @keyframes rise {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-105vh);
            opacity: 0;
          }
        }
        
        @keyframes wobble {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-15px); }
        }

        .float-bubble {
            position: absolute;
            bottom: 0;
            border-radius: 50%;
            background: rgba(200, 230, 255, 0.5);
            animation: float-rise infinite ease-out;
        }
        @keyframes float-rise {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(-150px);
                opacity: 0;
            }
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

        @keyframes scuttle {
          0% { transform: translateX(-100px); }
          48% { transform: translateX(calc(100vw + 50px)); }
          49% { opacity: 0; }
          50% { transform: translateX(calc(100vw + 50px)) scaleX(-1); }
          51% { opacity: 0.9; }
          98% { transform: translateX(-100px) scaleX(-1); }
          100% { transform: translateX(-100px); }
        }
        .animate-scuttle {
            animation: scuttle infinite linear;
        }
      `}</style>
    </>
  );
};

export default Map;