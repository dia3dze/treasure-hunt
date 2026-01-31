import { Net } from "../../shared/Modules/packages/Net";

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

export class TerrainService {
    private terrain = game.Workspace.Terrain;

    init() {
        this.generateTerrain();

        Net.listen(
            "Dig",
            (player: Player, pos: Vector3, size: number, dist: number) => {
                const char = player.Character;
                if (!char) return;

                const hrp = char.FindFirstChild("HumanoidRootPart") as Part;
                if (!hrp) return;
                if (hrp.Position.sub(pos).Magnitude > dist + 5) return;

                this.terrain.FillBall(pos, size, Enum.Material.Air);
            },
        );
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
