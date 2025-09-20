
export interface WeaponUpgrade {
    id: string;
    name: string;
    description: string;
    initialCost: number;
    costIncreaseFactor: number;
    spcIncrease: number;
    spsIncrease: number;
}

export interface CosmeticUpgrade {
    id: string;
    name: string;
    description: string;
    cost: number;
    type: 'hat' | 'color';
    value: string; // Tailwind class for color, or an ID for the hat component
}

export interface CosmeticsState {
    hat: string | null;
    color: string; // Tailwind bg color class
}

export interface GameState {
    scrap: number;
    scrapPerClick: number;
    scrapPerSecond: number;
    upgrades: { [key: string]: number }; // key: weapon id, value: level
    cosmetics: CosmeticsState;
}
