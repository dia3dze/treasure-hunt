import { Net } from "../../shared/Modules/packages/Net";
import TERRAIN_LAYERS_JSON from "../../shared/Data/Terrain/TerrainLayers.json";

interface TerrainLayer {
    material: string;
    height: number;
    toughness: number;
}
const TERRAIN_LAYERS = TERRAIN_LAYERS_JSON as unknown as TerrainLayer[];
const REGEN_DELAY = 150;

export class TerrainService {
    private terrain = game.Workspace.Terrain;
    private materialToughness = new Map<Enum.Material, number>();

    init() {
        for (const layer of TERRAIN_LAYERS) {
            const mat = Enum.Material[
                layer.material as keyof typeof Enum.Material
            ] as Enum.Material;
            this.materialToughness.set(mat, layer.toughness || 0);
        }
        this.generateTerrain();

        Net.onServerEvent(
            "Dig",
            (
                player: Player,
                pos: Vector3,
                size: number,
                dist: number,
                toughness: number,
            ) => {
                const char = player.Character;
                if (!char) return;

                const samplePos = pos.sub(new Vector3(0, 2, 0));
                const region = new Region3(
                    samplePos.sub(new Vector3(1, 1, 1)),
                    samplePos.add(new Vector3(1, 1, 1)),
                );
                const [materials] = this.terrain.ReadVoxels(
                    region.ExpandToGrid(4),
                    4,
                );
                const targetMaterial = materials[0][0][0];

                if (targetMaterial === Enum.Material.Air) return;

                const req = this.materialToughness.get(targetMaterial) || 0;
                if (toughness >= req) {
                    const half = new Vector3(size, size, size).mul(0.5);
                    const voxelRegion = new Region3(
                        pos.sub(half),
                        pos.add(half),
                    ).ExpandToGrid(4);
                    const [m, o] = this.terrain.ReadVoxels(voxelRegion, 4);

                    this.terrain.FillBall(pos, size, Enum.Material.Air);
                    task.delay(REGEN_DELAY, () =>
                        this.terrain.WriteVoxels(voxelRegion, 4, m, o),
                    );
                } else {
                    Net.sendToClient(
                        player,
                        "NotifyFail",
                        `Too tough! (Needs ${req})`,
                    );
                }
            },
        );
    }

    private generateTerrain() {
        const part = new Instance("Part", game.Workspace);
        part.Position = new Vector3(-50, 0, 0);
        part.Size = new Vector3(100, 1, 100);
        part.Anchored = true;

        const center = new Vector3(50, 0, 0);
        let currentY = 0;
        for (const layer of TERRAIN_LAYERS) {
            const mat = Enum.Material[
                layer.material as keyof typeof Enum.Material
            ] as Enum.Material;
            this.terrain.FillBlock(
                new CFrame(center.X, currentY - layer.height / 2, center.Z),
                new Vector3(100, layer.height, 100),
                mat,
            );
            currentY -= layer.height;
        }
    }
}
