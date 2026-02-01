import { Net } from "../../shared/Modules/packages/Net";
import TERRAIN_LAYERS_JSON from "../../shared/Data/Terrain/TerrainLayers.json";

interface TerrainLayer {
    material: string;
    height: number;
    toughness: number;
}

const TERRAIN_LAYERS = TERRAIN_LAYERS_JSON as unknown as TerrainLayer[];

export class TerrainService {
    private terrain = game.Workspace.Terrain;
    private materialToughness = new Map<Enum.Material, number>();

    init() {
        for (const layer of TERRAIN_LAYERS) {
            const material = Enum.Material[
                layer.material as keyof typeof Enum.Material
            ] as Enum.Material;
            this.materialToughness.set(material, layer.toughness || 0);
        }
        this.generateTerrain();

        Net.listen(
            "Dig",
            (
                player: Player,
                pos: Vector3,
                size: number,
                dist: number,
                shovelToughness: number,
            ) => {
                const char = player.Character;
                if (!char) return;

                const hrp = char.FindFirstChild("HumanoidRootPart") as Part;
                if (!hrp || hrp.Position.sub(pos).Magnitude > dist + 5) return;

                // Sample slightly below the surface to avoid reading Air
                const samplePos = pos.sub(new Vector3(0, 1, 0));
                const region = new Region3(
                    samplePos.sub(new Vector3(2, 2, 2)),
                    samplePos.add(new Vector3(2, 2, 2)),
                );
                const [materials] = this.terrain.ReadVoxels(
                    region.ExpandToGrid(4),
                    4,
                );

                const targetMaterial = materials[0][0][0];
                if (targetMaterial === Enum.Material.Air) return;

                const requiredToughness =
                    this.materialToughness.get(targetMaterial) || 0;

                if (shovelToughness >= requiredToughness) {
                    this.terrain.FillBall(pos, size, Enum.Material.Air);
                } else {
                    print("not enough toughness for player:", player);
                }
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
