import { Service, OnStart } from "@flamework/core";

const TERRAIN_LAYERS = [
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

@Service()
export class TerrainService implements OnStart {
    private terrain = game.Workspace.Terrain;

    onStart(): void {
        this.generateTerrain();
    }

    private generateTerrain() {
        this.createBasePart();
        this.fillTerrainLayers();
    }

    private createBasePart() {
        const part = new Instance("Part", game.Workspace);
        part.Position = new Vector3(-50, 0, 0);
        part.Size = new Vector3(100, 1, 100);
        part.Anchored = true;
    }

    private fillTerrainLayers() {
        const center = new Vector3(50, 0, 0);
        const size = new Vector3(100, 0, 100);
        let currentY = 0;

        for (const layer of TERRAIN_LAYERS) {
            this.terrain.FillBlock(
                new CFrame(center.X, currentY - layer.height / 2, center.Z),
                new Vector3(size.X, layer.height, size.Z),
                layer.material,
            );
            currentY -= layer.height;
        }
    }
}
