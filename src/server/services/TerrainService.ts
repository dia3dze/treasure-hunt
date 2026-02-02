import { Net } from "../../shared/Modules/packages/Net";
import TERRAIN_LAYERS_JSON from "../../shared/Data/Terrain/TerrainLayers.json";

interface TerrainLayer {
    material: string;
    height: number;
    toughness: number;
}

const TERRAIN_LAYERS = TERRAIN_LAYERS_JSON as unknown as TerrainLayer[];
const REGEN_DELAY = 5;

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

    private getMaterialAtHeight(y: number): Enum.Material {
        let currentY = 0;
        for (const layer of TERRAIN_LAYERS) {
            const nextY = currentY - layer.height;
            if (y <= currentY && y > nextY) {
                return Enum.Material[
                    layer.material as keyof typeof Enum.Material
                ] as Enum.Material;
            }
            currentY = nextY;
        }
        return Enum.Material.Rock;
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
        let currentY = 0;
        const center = new Vector3(50, 0, 0);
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
                const hrp = char?.FindFirstChild("HumanoidRootPart") as Part;
                if (!hrp || hrp.Position.sub(pos).Magnitude > dist + 5) return;

                const checkRegion = new Region3(
                    pos.sub(new Vector3(2, 4, 2)),
                    pos.add(new Vector3(2, 2, 2)),
                ).ExpandToGrid(4);
                const [mCheck] = this.terrain.ReadVoxels(checkRegion, 4);
                const targetMaterial = mCheck[0][0][0];

                if (targetMaterial === Enum.Material.Air) return;

                const req = this.materialToughness.get(targetMaterial) || 0;
                if (toughness >= req) {
                    const radius = size / 2;
                    const padding = radius + 6;

                    const voxelRegion = new Region3(
                        pos.sub(new Vector3(padding, padding, padding)),
                        pos.add(new Vector3(padding, padding, padding)),
                    ).ExpandToGrid(4);

                    const [m, o] = this.terrain.ReadVoxels(voxelRegion, 4);
                    const sizeX = m.Size.X;
                    const sizeY = m.Size.Y;
                    const sizeZ = m.Size.Z;

                    const minCorner = voxelRegion.CFrame.Position.sub(
                        voxelRegion.Size.mul(0.5),
                    );

                    for (let x = 0; x < sizeX; x++) {
                        for (let y = 0; y < sizeY; y++) {
                            for (let z = 0; z < sizeZ; z++) {
                                const voxelPos = minCorner.add(
                                    new Vector3(
                                        x * 4 + 2,
                                        y * 4 + 2,
                                        z * 4 + 2,
                                    ),
                                );
                                const d = voxelPos.sub(pos).Magnitude;
                                const threshold =
                                    (radius + 2.5) *
                                    (0.8 + math.random() * 0.5);

                                if (d < threshold) {
                                    m[x][y][z] = Enum.Material.Air;
                                    o[x][y][z] = 0;
                                }
                            }
                        }
                    }

                    this.terrain.WriteVoxels(voxelRegion, 4, m, o);

                    task.delay(REGEN_DELAY, () => {
                        const [rm, ro] = this.terrain.ReadVoxels(
                            voxelRegion,
                            4,
                        );
                        for (let x = 0; x < sizeX; x++) {
                            for (let y = 0; y < sizeY; y++) {
                                for (let z = 0; z < sizeZ; z++) {
                                    const vPos = minCorner.add(
                                        new Vector3(
                                            x * 4 + 2,
                                            y * 4 + 2,
                                            z * 4 + 2,
                                        ),
                                    );
                                    const d = vPos.sub(pos).Magnitude;
                                    if (d < radius + 6) {
                                        rm[x][y][z] = this.getMaterialAtHeight(
                                            vPos.Y,
                                        );
                                        ro[x][y][z] = 1;
                                    }
                                }
                            }
                        }
                        this.terrain.WriteVoxels(voxelRegion, 4, rm, ro);
                    });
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
