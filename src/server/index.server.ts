let terrain = game.Workspace.Terrain;
const testPosition = new CFrame(10, 0, 0);
const areaTerrain = { x: 100, y: 100 };

const terrainLayers = [
    { material: Enum.Material.Grass, height: 4 },
    { material: Enum.Material.Ground, height: 36 },
    { material: Enum.Material.Mud, height: 20 },
    { material: Enum.Material.Rock, height: 60 },
    { material: Enum.Material.Slate, height: 80 },
    { material: Enum.Material.Granite, height: 60 },
    { material: Enum.Material.Limestone, height: 40 },
    { material: Enum.Material.Basalt, height: 80 },
    { material: Enum.Material.CrackedLava, height: 40 },
];

let currentY = testPosition.Y;

for (const layer of terrainLayers) {
    terrain.FillBlock(
        new CFrame(testPosition.X, currentY - layer.height / 2, testPosition.Z),
        new Vector3(areaTerrain.x, layer.height, areaTerrain.y),
        layer.material,
    );
    currentY -= layer.height;
}
