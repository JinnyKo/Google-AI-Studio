
import React, { useState, useMemo } from 'react';
import { WEAPON_UPGRADES, COSMETIC_UPGRADES } from '../constants';
import { GameState } from '../types';

interface UpgradeStoreProps {
    scrap: number;
    upgrades: GameState['upgrades'];
    cosmetics: GameState['cosmetics'];
    onPurchase: (id: string, type: 'weapon' | 'cosmetic') => void;
}

type Tab = 'Weapons' | 'Cosmetics';

export const UpgradeStore: React.FC<UpgradeStoreProps> = ({ scrap, upgrades, cosmetics, onPurchase }) => {
    const [activeTab, setActiveTab] = useState<Tab>('Weapons');

    const weaponCosts = useMemo(() => {
        const costs: { [key: string]: number } = {};
        WEAPON_UPGRADES.forEach(weapon => {
            const currentLevel = upgrades[weapon.id] || 0;
            costs[weapon.id] = Math.floor(weapon.initialCost * Math.pow(weapon.costIncreaseFactor, currentLevel));
        });
        return costs;
    }, [upgrades]);
    
    const isCosmeticOwned = (id: string, type: 'hat' | 'color', value: string) => {
        if(type === 'hat') return cosmetics.hat === id;
        if(type === 'color') return cosmetics.color === value;
        return false;
    }

    const renderWeapons = () => (
        <div className="space-y-3">
            {WEAPON_UPGRADES.map(weapon => {
                const cost = weaponCosts[weapon.id];
                const level = upgrades[weapon.id] || 0;
                const canAfford = scrap >= cost;

                return (
                    <div key={weapon.id} className="bg-gray-800 p-3 rounded-lg border border-gray-700 transition-all duration-300 hover:border-cyan-400 hover:shadow-lg">
                        <div className="flex justify-between items-center">
                            <div>
                                <h4 className="font-bold text-white font-orbitron">{weapon.name} <span className="text-cyan-400 text-sm">(Lvl {level})</span></h4>
                                <p className="text-xs text-gray-400">{weapon.description}</p>
                                <p className="text-xs text-yellow-400">
                                    {weapon.spcIncrease > 0 && `+${weapon.spcIncrease} SPC `}
                                    {weapon.spsIncrease > 0 && `+${weapon.spsIncrease} SPS`}
                                </p>
                            </div>
                            <button
                                onClick={() => onPurchase(weapon.id, 'weapon')}
                                disabled={!canAfford}
                                className={`px-4 py-2 rounded-md text-sm font-bold transition-colors duration-200 ${
                                    canAfford 
                                    ? 'bg-cyan-600 hover:bg-cyan-500 text-white' 
                                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                }`}
                            >
                                {cost.toLocaleString()}
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
    
    const renderCosmetics = () => (
         <div className="space-y-3">
            {COSMETIC_UPGRADES.map(cosmetic => {
                const owned = isCosmeticOwned(cosmetic.id, cosmetic.type, cosmetic.value);
                const canAfford = scrap >= cosmetic.cost;
                
                return (
                     <div key={cosmetic.id} className="bg-gray-800 p-3 rounded-lg border border-gray-700 transition-all duration-300 hover:border-pink-400 hover:shadow-lg">
                        <div className="flex justify-between items-center">
                            <div>
                                <h4 className="font-bold text-white font-orbitron">{cosmetic.name}</h4>
                                <p className="text-xs text-gray-400">{cosmetic.description}</p>
                            </div>
                            <button
                                onClick={() => onPurchase(cosmetic.id, 'cosmetic')}
                                disabled={!canAfford || owned}
                                className={`px-4 py-2 rounded-md text-sm font-bold transition-colors duration-200 ${
                                    owned 
                                    ? 'bg-green-600 text-white cursor-default'
                                    : canAfford 
                                    ? 'bg-pink-600 hover:bg-pink-500 text-white' 
                                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                }`}
                            >
                                {owned ? 'Owned' : cosmetic.cost.toLocaleString()}
                            </button>
                        </div>
                    </div>
                )
            })}
        </div>
    )

    return (
        <div className="bg-gray-800/50 p-4 rounded-xl shadow-2xl border border-gray-700 h-full flex flex-col">
            <h3 className="text-2xl font-orbitron text-center mb-4 text-white">Upgrades</h3>
            <div className="flex border-b border-gray-700 mb-4">
                <button 
                    onClick={() => setActiveTab('Weapons')}
                    className={`flex-1 py-2 text-sm font-bold transition-colors duration-200 ${activeTab === 'Weapons' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-white'}`}
                >Weapons</button>
                <button 
                    onClick={() => setActiveTab('Cosmetics')}
                    className={`flex-1 py-2 text-sm font-bold transition-colors duration-200 ${activeTab === 'Cosmetics' ? 'text-pink-400 border-b-2 border-pink-400' : 'text-gray-400 hover:text-white'}`}
                >Cosmetics</button>
            </div>
            <div className="overflow-y-auto flex-grow pr-2 max-h-[60vh] lg:max-h-full">
                {activeTab === 'Weapons' ? renderWeapons() : renderCosmetics()}
            </div>
        </div>
    );
};
