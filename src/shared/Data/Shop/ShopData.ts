export interface ShopItem {
    name: string;
    price: number;
    category: "Shovels" | "Explosives" | "Upgrades";
    toolName?: string;
    amount?: number;
}

export const SHOP_ITEMS: ShopItem[] = [
    {
        name: "Stone Shovel",
        price: 150,
        category: "Shovels",
        toolName: "StoneShovel",
    },
    {
        name: "Copper Shovel",
        price: 500,
        category: "Shovels",
        toolName: "CopperShovel",
    },
    {
        name: "Steel Shovel",
        price: 1500,
        category: "Shovels",
        toolName: "SteelShovel",
    },
    {
        name: "Gold Shovel",
        price: 5000,
        category: "Shovels",
        toolName: "GoldShovel",
    },
    {
        name: "Diamond Shovel",
        price: 15000,
        category: "Shovels",
        toolName: "DiamondShovel",
    },
    {
        name: "Ademantite Shovel",
        price: 50000,
        category: "Shovels",
        toolName: "Ademantite",
    },

    {
        name: "Dynamite Stack",
        price: 300,
        category: "Explosives",
        toolName: "DynamiteStack",
    },
    {
        name: "Hand Granade",
        price: 800,
        category: "Explosives",
        toolName: "HandGranade",
    },
    {
        name: "Keg Bomb",
        price: 2000,
        category: "Explosives",
        toolName: "KegBomb",
    },
    {
        name: "C4 Charge",
        price: 10000,
        category: "Explosives",
        toolName: "DemolitionCharge",
    },

    { name: "Medium Bag", price: 500, category: "Upgrades", amount: 250 },
    { name: "Large Bag", price: 2500, category: "Upgrades", amount: 1000 },
    {
        name: "Industrial Bag",
        price: 10000,
        category: "Upgrades",
        amount: 5000,
    },
];
