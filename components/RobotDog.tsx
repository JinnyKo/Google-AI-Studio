import React from 'react';
import { GameState } from '../types';

interface RobotDogProps {
    upgrades: GameState['upgrades'];
    cosmetics: GameState['cosmetics'];
    isFiring: boolean;
}

const PropellerHat: React.FC = () => (
    <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-10 h-10">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-1 h-4 bg-gray-400"></div>
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-1 bg-yellow-400 animate-spin"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-4 bg-blue-500 rounded-t-full border-b-2 border-blue-700"></div>
    </div>
);

const CowboyHat: React.FC = () => (
    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-10 flex flex-col items-center">
        <div className="w-16 h-8 bg-amber-800 rounded-t-lg border-b-4 border-amber-900"></div>
        <div className="w-24 h-2 bg-amber-800 rounded-full"></div>
    </div>
);

const TopHat: React.FC = () => (
     <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-16 h-12 flex flex-col items-center">
        <div className="w-14 h-10 bg-gray-800 border-2 border-gray-600"></div>
        <div className="w-16 h-2 bg-gray-800 rounded-full border-2 border-gray-600"></div>
    </div>
);


export const RobotDog: React.FC<RobotDogProps> = ({ upgrades, cosmetics, isFiring }) => {
    const renderHat = () => {
        switch (cosmetics.hat) {
            case 'hat_propeller': return <PropellerHat />;
            case 'hat_cowboy': return <CowboyHat />;
            case 'hat_tophat': return <TopHat />;
            default: return null;
        }
    };
    
    // Unitree GO2-inspired design
    return (
        <div className="relative w-80 h-64 scale-90 md:scale-100">
            {/* Legs - background */}
            <div className="absolute bottom-12 left-[110px] w-6 h-16 bg-gray-500 rounded -rotate-12"></div>
            <div className="absolute bottom-4 left-[95px] w-5 h-20 bg-gray-600 rounded rotate-12"></div>
            <div className="absolute bottom-12 right-[110px] w-6 h-16 bg-gray-500 rounded rotate-12"></div>
            <div className="absolute bottom-4 right-[95px] w-5 h-20 bg-gray-600 rounded -rotate-12"></div>
            
            {/* Body */}
            <div className={`absolute top-16 left-1/2 -translate-x-1/2 w-56 h-20 ${cosmetics.color} rounded-lg border-4 border-gray-400 shadow-lg flex items-center justify-center`}>
                <div className="w-10 h-10 bg-cyan-400 rounded-full animate-pulse shadow-cyan-500/50 border-2 border-cyan-200"></div>
            </div>
            
            {/* Legs - foreground */}
            <div className="absolute bottom-10 left-[60px] w-6 h-20 bg-gray-500 rounded -rotate-12"></div>
            <div className="absolute bottom-0 left-[45px] w-5 h-24 bg-gray-600 rounded rotate-12"></div>
            <div className="absolute bottom-10 right-[60px] w-6 h-20 bg-gray-500 rounded rotate-12"></div>
            <div className="absolute bottom-0 right-[45px] w-5 h-24 bg-gray-600 rounded -rotate-12"></div>

            {/* Head */}
            <div className="absolute top-[70px] -left-8 w-28 h-12 bg-gray-700 rounded-md border-4 border-gray-500 -rotate-15">
                <div className="absolute top-1/2 -translate-y-1/2 left-2 w-20 h-5 bg-black rounded-full flex items-center px-2">
                    <div className="w-full h-2 bg-cyan-500 rounded-full shadow-lg shadow-cyan-500/50"></div>
                </div>
                 {renderHat()}
            </div>
            
            {/* Weapon Mount */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 w-24 h-12 bg-gray-800 rounded-t-lg border-x-4 border-t-4 border-gray-600"></div>

            {/* Weapons & Projectiles Container */}
            <div className="absolute top-0 right-[-220px] w-96 h-48">
                {/* Gatling */}
                {upgrades['gatling'] > 0 && 
                    <div className="absolute top-[85px] left-[-20px]">
                        <div className="w-24 h-10 bg-gray-700 border-2 border-gray-400 rounded-md flex justify-around p-1 items-center">
                            {[...Array(4)].map((_, i) => <div key={i} className="w-1 h-8 bg-gray-900 rounded-full"></div>)}
                        </div>
                        <div className="w-12 h-6 bg-gray-600 absolute -bottom-4 left-6 rounded"></div>
                        {isFiring && [...Array(3)].map((_, i) => (
                            <div key={i} style={{ animationDelay: `${i * 0.05}s` }} className="absolute top-4 -right-12 w-10 h-1 bg-yellow-300 rounded-full animate-pistol-shot opacity-0"></div>
                        ))}
                    </div>
                }
                {/* Pistol */}
                {upgrades['pistol'] > 0 && 
                    <div className="absolute top-[120px] left-[-5px]">
                        <div className="w-16 h-8 bg-gray-800 border-2 border-gray-400 rounded-sm">
                            <div className="w-8 h-2 bg-gray-600 absolute -top-1 left-2"></div>
                        </div>
                        {isFiring && <div className="absolute top-3 -right-2 w-1 h-1 bg-yellow-300 rounded-full shadow-[0_0_8px_3px_#fef08a] animate-muzzle-flash opacity-0"></div>}
                        {isFiring && <div className="absolute top-3 -right-6 w-6 h-1 bg-yellow-400 rounded-full animate-pistol-shot opacity-0"></div>}
                    </div>
                }
                 {/* Missile Pod */}
                {upgrades['missile'] > 0 && 
                    <div className="absolute top-[40px] left-[-10px]">
                        <div className="w-20 h-12 bg-green-800 border-2 border-green-500 rounded-md grid grid-cols-2 gap-1 p-1">
                            {[...Array(4)].map((_,i) => <div key={i} className="bg-gray-900 rounded-full flex items-center justify-center"><div className="w-2 h-2 bg-yellow-400 rounded-full"></div></div>)}
                        </div>
                        {isFiring && 
                            <div className="absolute top-5 -right-4 w-8 h-4 bg-gray-400 rounded-r-full rounded-l-sm animate-missile-shot opacity-0">
                                <div className="absolute -left-4 w-6 h-4 bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full blur-sm"></div>
                            </div>
                        }
                    </div>
                }
                 {/* Plasma Cannon */}
                {upgrades['cannon'] > 0 && 
                    <div className="absolute top-[70px] left-[50px]">
                        <div className="w-32 h-14 bg-blue-800 border-4 border-blue-400 rounded-lg flex items-center">
                            <div className="w-16 h-3 bg-cyan-300 ml-1 rounded-full"></div>
                        </div>
                        <div className="w-5 h-5 rounded-full bg-cyan-300 absolute top-1/2 -translate-y-1/2 -right-2 border-2 border-blue-400"></div>
                        {isFiring && <div className="absolute top-1/2 -translate-y-1/2 right-12 w-16 h-16 bg-cyan-400 rounded-full animate-cannon-shot opacity-0"></div>}
                    </div>
                }
                {/* Railgun */}
                {upgrades['railgun'] > 0 && 
                    <div className="absolute top-[35px] left-[30px]">
                        <div className="w-48 h-8 bg-purple-900/50 border-y-2 border-purple-500 flex flex-col justify-between p-1">
                           <div className="w-full h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"></div>
                           <div className="w-full h-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full"></div>
                        </div>
                        {isFiring && <div className="absolute top-1/2 -translate-y-1/2 -right-2 w-64 h-2 bg-gradient-to-r from-white via-cyan-300 to-transparent rounded-full animate-railgun-shot opacity-0"></div>}
                    </div>
                }
            </div>
        </div>
    );
};