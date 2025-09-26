import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GameState, Badge, BadgeId, Location } from './types';
import { INITIAL_BATTERY, MAX_DEPTH, DIVE_SPEED, SURFACE_SPEED, BATTERY_DRAIN_RATE, DATA_COLLECTION_RATE, LOCATIONS, BADGES } from './constants';
import { getOceanFact, getBadgeFact } from './services/geminiService';
import Map from './components/Map';
import Controls from './components/Controls';
import Scoreboard from './components/Scoreboard';
import BadgeDisplay from './components/BadgeDisplay';
import Modal from './components/Modal';
import PerformanceTracker from './components/PerformanceTracker';
import LocationPanel from './components/LocationPanel';

function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.Idle);
  const [score, setScore] = useState(0);
  const [battery, setBattery] = useState(INITIAL_BATTERY);
  const [depth, setDepth] = useState(0);
  const [targetDepth, setTargetDepth] = useState(0);
  const [dataCollected, setDataCollected] = useState(0);
  const [currentLocation, setCurrentLocation] = useState<Location>(() => LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)]);
  const [earnedBadges, setEarnedBadges] = useState<Set<BadgeId>>(new Set());
  const [modalContent, setModalContent] = useState<{ title: string, body: React.ReactNode } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTrackerVisible, setIsTrackerVisible] = useState(false);
  const [isLocationPanelOpen, setIsLocationPanelOpen] = useState(false);
  const [performanceStats, setPerformanceStats] = useState({
    totalData: 0,
    deepestDive: 0,
    diveCount: 0,
  });

  const resetGame = useCallback(() => {
    setGameState(GameState.Idle);
    setScore(0);
    setBattery(INITIAL_BATTERY);
    setDepth(0);
    setDataCollected(0);
    setCurrentLocation(LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)]);
    setEarnedBadges(new Set());
    setModalContent(null);
    setIsLoading(false);
    setIsTrackerVisible(false);
    setIsLocationPanelOpen(false);
    setPerformanceStats({
      totalData: 0,
      deepestDive: 0,
      diveCount: 0,
    });
  }, []);

  const startNextTurn = useCallback(() => {
    setModalContent(null);
    setIsLoading(false);
    setGameState(GameState.Idle);
  }, []);
  
  const handleLocationSelect = (location: Location) => {
    setIsLocationPanelOpen(false);
    if (location.id !== currentLocation.id) {
      setCurrentLocation(location);
      setGameState(GameState.Traveling);
    }
  };

  const displaySingleBadge = useCallback(async (badge: Badge) => {
    setIsLoading(true);
    const fact = await getBadgeFact(badge.name, badge.description);
    setIsLoading(false);
    
    setModalContent({
        title: "Achievement Unlocked!",
        body: (
            <div className="flex flex-col items-center">
                <div className="flex flex-col items-center p-3 bg-yellow-100 rounded-lg w-full shadow-md">
                    <div className="flex items-center space-x-3 w-full">
                        <div className="text-4xl">{badge.icon}</div>
                        <div className="text-left">
                            <h3 className="font-bold text-yellow-800">{badge.name}</h3>
                            <p className="text-sm text-yellow-700">{badge.description}</p>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600 italic mt-2 pt-2 border-t border-yellow-200 w-full text-center">{fact}</p>
                </div>
                <button
                    onClick={startNextTurn}
                    className="mt-6 px-6 py-2 bg-blue-500 text-white font-bold rounded-full hover:bg-blue-600 transition-colors"
                >
                    Continue
                </button>
            </div>
        )
    });
  }, [startNextTurn]);
  
  const processSurfaceData = useCallback(async () => {
    setIsLoading(true);
    const dataAmount = Math.round(dataCollected);
    setScore(prev => prev + 50); // Fixed 50 points per dive
    setPerformanceStats(prev => ({ ...prev, totalData: prev.totalData + dataAmount }));
    setDataCollected(0);

    const newBadge: Badge | undefined = BADGES.find(badge => {
      if (!earnedBadges.has(badge.id)) {
        return badge.condition({ depth: targetDepth, dataCollected: dataAmount, location: currentLocation.id, earnedBadges });
      }
      return false;
    });

    const oceanFact = await getOceanFact(currentLocation.name, targetDepth);
    setIsLoading(false);
    
    const handleContinueFromData = () => {
        if (newBadge) {
            setEarnedBadges(prev => new Set([...prev, newBadge.id]));
            displaySingleBadge(newBadge);
        } else {
            startNextTurn();
        }
    };
    
    setModalContent({
        title: `Data Transmitted from ${currentLocation.name}!`,
        body: (
            <div className="text-center">
                <p className="text-4xl font-bold text-blue-500 mb-4">+50 Points!</p>
                <h3 className="text-lg font-bold mb-2 text-gray-700">Ocean Fact:</h3>
                <p className="text-gray-600 italic mb-6">{oceanFact}</p>
                <button
                    onClick={handleContinueFromData}
                    className="px-6 py-2 bg-blue-500 text-white font-bold rounded-full hover:bg-blue-600 transition-colors"
                >
                    Continue
                </button>
            </div>
        )
    });
  }, [dataCollected, currentLocation, earnedBadges, targetDepth, displaySingleBadge, startNextTurn]);

  const handleDive = (newTargetDepth: number) => {
    if (gameState === GameState.Idle && battery > 0) {
      setGameState(GameState.Diving);
      setTargetDepth(newTargetDepth);
      setPerformanceStats(prev => ({
        ...prev,
        diveCount: prev.diveCount + 1,
        deepestDive: Math.max(prev.deepestDive, newTargetDepth),
      }));
    }
  };

  const handleSurface = () => {
    if (gameState === GameState.Collecting) {
      setGameState(GameState.Surfacing);
    }
  };

  // Travel state handler
  useEffect(() => {
    if (gameState === GameState.Traveling) {
        const travelTime = 2000; 
        const timer = window.setTimeout(() => {
            setGameState(GameState.Idle);
        }, travelTime);
        return () => clearTimeout(timer);
    }
  }, [gameState]);
  
  // Game Loop
  useEffect(() => {
    if (battery <= 0 && gameState !== GameState.GameOver) {
      setGameState(GameState.GameOver);
      setModalContent({
        title: "Game Over",
        body: (
          <div className="text-center">
            <p className="text-lg mb-4">Your float ran out of battery!</p>
            <p className="text-2xl font-bold mb-6">Final Score: {score}</p>
            <button
              onClick={resetGame}
              className="px-6 py-2 bg-blue-500 text-white font-bold rounded-full hover:bg-blue-600 transition-colors"
            >
              Play Again
            </button>
          </div>
        )
      });
      return;
    }

    let interval: number;

    switch (gameState) {
      case GameState.Diving:
        interval = window.setInterval(() => {
          setDepth(prev => {
            const newDepth = Math.min(prev + DIVE_SPEED, targetDepth);
            if (newDepth >= targetDepth) {
              setGameState(GameState.Collecting);
            }
            return newDepth;
          });
          setBattery(prev => Math.max(0, prev - BATTERY_DRAIN_RATE / 2));
        }, 100);
        break;

      case GameState.Collecting:
        interval = window.setInterval(() => {
          setDataCollected(prev => prev + DATA_COLLECTION_RATE);
          setBattery(prev => Math.max(0, prev - BATTERY_DRAIN_RATE));
        }, 100);
        break;

      case GameState.Surfacing:
        interval = window.setInterval(() => {
          setDepth(prev => {
            const newDepth = Math.max(0, prev - SURFACE_SPEED);
            if (newDepth === 0) {
              setGameState(GameState.Processing);
              processSurfaceData();
            }
            return newDepth;
          });
        }, 100);
        break;
    }

    return () => clearInterval(interval);
  }, [gameState, battery, score, resetGame, targetDepth, processSurfaceData]);
  
  const allBadges = useMemo(() => BADGES, []);

  return (
    <div className="relative w-screen h-screen bg-blue-900 overflow-hidden text-gray-800">
      <Map depth={depth} gameState={gameState} />

      <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex justify-between items-start z-10">
        <div className="flex flex-col items-start">
          <Scoreboard score={score} dataCollected={dataCollected} />
          <div className="flex justify-center w-full">
             <button
                onClick={() => setIsTrackerVisible(true)}
                disabled={gameState !== GameState.Idle || isLocationPanelOpen}
                className="mt-3 bg-black/30 backdrop-blur-sm rounded-full p-3 text-white shadow-lg hover:bg-black/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Open performance tracker"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </button>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-4">
            <h1 className="text-2xl md:text-4xl font-black text-white text-right shadow-lg [text-shadow:_2px_2px_4px_rgb(0_0_0_/_50%)]">
              Argo Float<br />Adventure
            </h1>
             <button
                onClick={() => setIsLocationPanelOpen(true)}
                disabled={gameState !== GameState.Idle}
                className="font-bold text-lg text-cyan-200 bg-black/30 rounded-full px-4 py-1 shadow-md hover:bg-black/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                📍 {currentLocation.name}
            </button>
            <BadgeDisplay badges={allBadges} earnedIds={earnedBadges} />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 z-10">
        <Controls
          gameState={gameState}
          battery={battery}
          depth={depth}
          onDive={handleDive}
          onSurface={handleSurface}
          disabled={isLocationPanelOpen}
        />
      </div>

      {(modalContent || isLoading) && (
        <Modal title={isLoading && !modalContent ? "Processing..." : modalContent?.title} onClose={gameState !== GameState.GameOver && !isLoading ? () => setModalContent(null) : undefined}>
          {isLoading && !modalContent ? (
            <div className="flex justify-center items-center p-8">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
            </div>
          ) : modalContent?.body}
        </Modal>
      )}
      
      {isLocationPanelOpen && (
        <LocationPanel
          onSelectLocation={handleLocationSelect}
          onClose={() => setIsLocationPanelOpen(false)}
          currentLocationId={currentLocation.id}
        />
      )}

      {isTrackerVisible && (
        <PerformanceTracker
          onClose={() => setIsTrackerVisible(false)}
          stats={{
            ...performanceStats,
            badgesEarned: earnedBadges.size,
            totalBadges: allBadges.length,
          }}
        />
      )}
    </div>
  );
}

export default App;