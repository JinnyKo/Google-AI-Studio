import React, { useState, useEffect, useCallback } from 'react';
import { RobotDog } from './components/RobotDog';
import { UpgradeStore } from './components/UpgradeStore';
import { StatsDisplay } from './components/StatsDisplay';
import { ClickButton } from './components/ClickButton';
import { GameState } from './types';
import { WEAPON_UPGRADES, COSMETIC_UPGRADES } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    scrap: 0,
    scrapPerClick: 1,
    scrapPerSecond: 0,
    upgrades: {},
    cosmetics: {
      hat: null,
      color: 'bg-gray-600'
    },
  });
  const [isFiring, setIsFiring] = useState(false);

  // Passive scrap generation
  useEffect(() => {
    const timer = setInterval(() => {
      setGameState(prev => ({ ...prev, scrap: prev.scrap + prev.scrapPerSecond }));
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState.scrapPerSecond]);

  const handleScrapClick = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      scrap: prev.scrap + prev.scrapPerClick,
    }));
    setIsFiring(true);
    setTimeout(() => setIsFiring(false), 200);
  }, [gameState.scrapPerClick]);

  const handlePurchase = useCallback((id: string, type: 'weapon' | 'cosmetic') => {
    setGameState(prev => {
      const newState = { ...prev };

      if (type === 'weapon') {
        const weapon = WEAPON_UPGRADES.find(w => w.id === id);
        if (!weapon) return prev;

        const currentLevel = newState.upgrades[id] || 0;
        const cost = Math.floor(weapon.initialCost * Math.pow(weapon.costIncreaseFactor, currentLevel));
        
        if (newState.scrap >= cost) {
          newState.scrap -= cost;
          newState.upgrades[id] = currentLevel + 1;
          newState.scrapPerClick += weapon.spcIncrease;
          newState.scrapPerSecond += weapon.spsIncrease;
        }
      } else if (type === 'cosmetic') {
        const cosmetic = COSMETIC_UPGRADES.find(c => c.id === id);
        if (!cosmetic || newState.scrap < cosmetic.cost || (newState.cosmetics.hat === cosmetic.id || newState.cosmetics.color === cosmetic.value) ) return prev;

        newState.scrap -= cosmetic.cost;
        if (cosmetic.type === 'hat') {
          newState.cosmetics.hat = cosmetic.id;
        } else if (cosmetic.type === 'color') {
          newState.cosmetics.color = cosmetic.value;
        }
      }
      return newState;
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center justify-center p-4 selection:bg-cyan-400 selection:text-black">
      <header className="w-full max-w-6xl mx-auto text-center mb-4">
        <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-cyan-400">지니 대장의 고투 전쟁터 보내기</h1>
        <p className="text-gray-400 mt-1">스크랩을 모아 GO2를 최강의 전투 병기로 만드세요!</p>
      </header>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <main className="lg:col-span-2 bg-gray-800/50 p-6 rounded-xl shadow-2xl border border-gray-700 flex flex-col items-center justify-between">
          <StatsDisplay 
            scrap={gameState.scrap}
            scrapPerClick={gameState.scrapPerClick}
            scrapPerSecond={gameState.scrapPerSecond}
          />
          <div className="flex-grow flex items-center justify-center w-full my-6">
            <RobotDog 
                upgrades={gameState.upgrades}
                cosmetics={gameState.cosmetics}
                isFiring={isFiring}
            />
          </div>
          <ClickButton onClick={handleScrapClick} />
        </main>
        
        <aside className="lg:col-span-1">
          <UpgradeStore 
            scrap={gameState.scrap}
            upgrades={gameState.upgrades}
            cosmetics={gameState.cosmetics}
            onPurchase={handlePurchase}
          />
        </aside>
      </div>

      <footer className="text-center mt-6 text-gray-500 text-sm">
        <p>Built with React, TypeScript, and Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default App;