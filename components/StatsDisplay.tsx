
import React from 'react';

interface StatsDisplayProps {
    scrap: number;
    scrapPerClick: number;
    scrapPerSecond: number;
}

const ScrapIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block mr-2 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm1.293 15.707l-3-3a.999.999 0 010-1.414l3-3a.999.999 0 111.414 1.414L10.414 12l2.293 2.293a.999.999 0 11-1.414 1.414z" />
        <path d="M14.707 14.293a.999.999 0 011.414 0l3 3a.999.999 0 11-1.414 1.414l-3-3a.999.999 0 010-1.414z" />
        <path d="M12 8c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4zm0 6c-1.103 0-2-.897-2-2s.897-2 2-2 2 .897 2 2-.897 2-2 2z"/>
    </svg>
);


export const StatsDisplay: React.FC<StatsDisplayProps> = ({ scrap, scrapPerClick, scrapPerSecond }) => {
    return (
        <div className="w-full bg-gray-900/70 p-4 rounded-lg text-center border border-gray-700">
            <div className="text-3xl font-orbitron font-bold text-yellow-300 flex items-center justify-center">
                <ScrapIcon />
                <span>{Math.floor(scrap).toLocaleString()}</span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Scrap Collected</p>
            <div className="flex justify-around mt-3 text-xs md:text-sm text-gray-300">
                <span>SPC: <span className="font-bold text-cyan-400">{scrapPerClick.toLocaleString()}</span></span>
                <span>SPS: <span className="font-bold text-cyan-400">{scrapPerSecond.toLocaleString()}</span></span>
            </div>
        </div>
    );
};
