import { Net } from "../../shared/Modules/packages/Net";
import TERRAIN_LAYERS from "../../shared/Data/Terrain/TerrainLayers.json";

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

    // Don't change access logic, json has strings and we need Enum.Material
    private fillTerrainLayers() {
        const center = new Vector3(50, 0, 0);
        const size = new Vector3(100, 0, 100);
        let currentY = 0;

        for (const layer of TERRAIN_LAYERS) {
            const material = Enum.Material[
                layer.material as keyof typeof Enum.Material
            ] as Enum.Material;

            this.terrain.FillBlock(
                new CFrame(center.X, currentY - layer.height / 2, center.Z),
                new Vector3(size.X, layer.height, size.Z),
                material,
            );

            currentY -= layer.height;
        }
    }
}
