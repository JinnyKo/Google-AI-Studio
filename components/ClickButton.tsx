
import React from 'react';

interface ClickButtonProps {
    onClick: () => void;
}

export const ClickButton: React.FC<ClickButtonProps> = ({ onClick }) => {
    return (
        <button 
            onClick={onClick}
            className="w-full max-w-sm py-4 px-8 bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-orbitron font-bold text-xl rounded-lg shadow-lg
                       hover:from-cyan-400 hover:to-blue-500 
                       active:scale-95 active:shadow-inner
                       transition-all duration-150 ease-in-out
                       border-2 border-cyan-300/50"
        >
            COLLECT SCRAP
        </button>
    );
};
