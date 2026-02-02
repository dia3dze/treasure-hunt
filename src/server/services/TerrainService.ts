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
        this.parseLayers();
        this.generateTerrain();
        this.setUpEvents();
    }

    private parseLayers() {
        for (const layer of TERRAIN_LAYERS) {
            const mat = Enum.Material[
                layer.material as keyof typeof Enum.Material
            ] as Enum.Material;
            this.materialToughness.set(mat, layer.toughness || 0);
        }
    }

    private generateTerrain() {
        let totalHeight = 0;
        for (const layer of TERRAIN_LAYERS) totalHeight += layer.height;

        this.createBorders(totalHeight);
        this.fillTerrainLayers();
    }

    private createBorders(totalHeight: number) {
        const center = new Vector3(50, -totalHeight / 2, 0);
        const size = new Vector3(100, totalHeight, 100);

        const makeWall = (cf: CFrame, s: Vector3) => {
            const p = new Instance("Part");
            p.Size = s;
            p.CFrame = cf;
            p.Anchored = true;
            p.Material = Enum.Material.Slate;
            p.Color = Color3.fromRGB(50, 50, 50);
            p.Parent = game.Workspace;
        };

        makeWall(
            new CFrame(center.X, -totalHeight - 0.5, center.Z),
            new Vector3(size.X + 2, 1, size.Z + 2),
        );
        makeWall(
            new CFrame(-0.5, center.Y, center.Z),
            new Vector3(1, size.Y, size.Z),
        );
        makeWall(
            new CFrame(100.5, center.Y, center.Z),
            new Vector3(1, size.Y, size.Z),
        );
        makeWall(
            new CFrame(center.X, center.Y, -50.5),
            new Vector3(size.X, size.Y, 1),
        );
        makeWall(
            new CFrame(center.X, center.Y, 50.5),
            new Vector3(size.X, size.Y, 1),
        );
    }

    private fillTerrainLayers() {
        const center = new Vector3(50, 0, 0);
        const size = new Vector3(100, 0, 100);
        let currentY = 0;

        for (const layer of TERRAIN_LAYERS) {
            const mat = Enum.Material[
                layer.material as keyof typeof Enum.Material
            ] as Enum.Material;
            this.terrain.FillBlock(
                new CFrame(center.X, currentY - layer.height / 2, center.Z),
                new Vector3(size.X, layer.height, size.Z),
                mat,
            );
            currentY -= layer.height;
        }
    }

    private setUpEvents() {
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

                    // Deep copy original voxels for regeneration
                    const backupM = m.map((layer) =>
                        layer.map((row) => [...row]),
                    );
                    const backupO = o.map((layer) =>
                        layer.map((row) => [...row]),
                    );

                    const radius = size / 2;
                    const resolution = m.size();

                    for (let x = 0; x < resolution; x++) {
                        for (let y = 0; y < resolution; y++) {
                            for (let z = 0; z < resolution; z++) {
                                const offset = new Vector3(
                                    (x - resolution / 2) * 4,
                                    (y - resolution / 2) * 4,
                                    (z - resolution / 2) * 4,
                                );

                                // Randomize the radius threshold per voxel for jagged edges
                                const randomRadius =
                                    radius * (0.7 + math.random() * 0.6);

                                if (offset.Magnitude < randomRadius) {
                                    m[x][y][z] = Enum.Material.Air;
                                    o[x][y][z] = 0;
                                }
                            }
                        }
                    }

                    this.terrain.WriteVoxels(voxelRegion, 4, m, o);
                    task.delay(REGEN_DELAY, () =>
                        this.terrain.WriteVoxels(
                            voxelRegion,
                            4,
                            backupM,
                            backupO,
                        ),
                    );
                } else {
                    Net.sendToClient(
                        player,
                        "NotifyFail",
                        `Too tough! (Needs tier ${req} shovel)`,
                    );
                }
            },
        );
    }
}
