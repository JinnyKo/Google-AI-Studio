import { WeaponUpgrade, CosmeticUpgrade } from './types';

export const WEAPON_UPGRADES: WeaponUpgrade[] = [
    {
        id: 'pistol',
        name: 'Scrap Pistol',
        description: 'A simple, reliable sidearm.',
        initialCost: 10,
        costIncreaseFactor: 1.12,
        spcIncrease: 1,
        spsIncrease: 0,
    },
    {
        id: 'gatling',
        name: 'Gatling Gun',
        description: 'High fire rate for passive scrap.',
        initialCost: 40,
        costIncreaseFactor: 1.18,
        spcIncrease: 0,
        spsIncrease: 2,
    },
    {
        id: 'missile',
        name: 'Missile Pod',
        description: 'Launches explosive scrap collectors.',
        initialCost: 150,
        costIncreaseFactor: 1.22,
        spcIncrease: 5,
        spsIncrease: 10,
    },
    {
        id: 'cannon',
        name: 'Plasma Cannon',
        description: 'A heavy-hitter for big gains.',
        initialCost: 500,
        costIncreaseFactor: 1.28,
        spcIncrease: 25,
        spsIncrease: 50,
    },
    {
        id: 'railgun',
        name: 'Railgun',
        description: 'Fires projectiles at hypersonic speeds.',
        initialCost: 950,
        costIncreaseFactor: 1.30,
        spcIncrease: 100,
        spsIncrease: 250,
    }
];

export const COSMETIC_UPGRADES: CosmeticUpgrade[] = [
    {
        id: 'hat_propeller',
        name: 'Propeller Hat',
        description: 'A whimsical, classic look.',
        cost: 150,
        type: 'hat',
        value: 'propeller'
    },
    {
        id: 'hat_cowboy',
        name: 'Cowboy Hat',
        description: 'Yee-haw, partner!',
        cost: 400,
        type: 'hat',
        value: 'cowboy'
    },
     {
        id: 'hat_tophat',
        name: 'Top Hat',
        description: 'For a distinguished machine.',
        cost: 750,
        type: 'hat',
        value: 'tophat'
    },
    {
        id: 'color_blue',
        name: 'Cobalt Blue',
        description: 'A sleek, cool coating.',
        cost: 100,
        type: 'color',
        value: 'bg-blue-600'
    },
     {
        id: 'color_red',
        name: 'Racing Red',
        description: 'Warning: may increase speed.',
        cost: 100,
        type: 'color',
        value: 'bg-red-600'
    },
    {
        id: 'color_gold',
        name: 'Gilded Gold',
        description: 'The peak of luxury.',
        cost: 1000,
        type: 'color',
        value: 'bg-yellow-500'
    }
];