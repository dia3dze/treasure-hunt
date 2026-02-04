import { Net } from "../../shared/Modules/packages/Net";
import TERRAIN_LAYERS_JSON from "../../shared/Data/Terrain/TerrainLayers.json";

interface TerrainLayer {
    material: string;
    height: number;
    toughness: number;
    yield: number;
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

        const mapFolder =
            game.Workspace.FindFirstChild("Map") ||
            new Instance("Folder", game.Workspace);
        mapFolder.Name = "Map";

        this.createBorders(totalHeight, mapFolder);
        this.createLobby(mapFolder);
        this.fillTerrainLayers();
    }

    private createLobby(parent: Instance) {
        const floor = new Instance("Part");
        floor.Name = "LobbyFloor";
        floor.Size = new Vector3(150, 1, 150);
        floor.Position = new Vector3(-75, -0.5, 0);
        floor.Anchored = true;
        floor.Color = Color3.fromRGB(45, 45, 45);
        floor.Material = Enum.Material.Concrete;
        floor.Parent = parent;

        this.createZone(
            parent,
            "SellZone",
            new Vector3(-50, 0.1, 30),
            Color3.fromRGB(0, 255, 120),
            "SELL AREA",
            "OnSellZoneTouched",
        );
        this.createZone(
            parent,
            "ShopZone",
            new Vector3(-50, 0.1, -30),
            Color3.fromRGB(255, 220, 0),
            "SHOP",
            "OnShopZoneTouched",
        );
    }

    private createZone(
        parent: Instance,
        name: string,
        pos: Vector3,
        color: Color3,
        labelText: string,
        event: string,
    ) {
        const zone = new Instance("Part");
        zone.Name = name;
        zone.Size = new Vector3(15, 0.2, 15);
        zone.Position = pos;
        zone.Anchored = true;
        zone.CanCollide = false;
        zone.Color = color;
        zone.Material = Enum.Material.Neon;
        zone.Parent = parent;

        const gui = new Instance("BillboardGui");
        gui.Size = new UDim2(0, 200, 0, 50);
        gui.StudsOffset = new Vector3(0, 5, 0);
        gui.Adornee = zone;
        gui.AlwaysOnTop = true;
        gui.Parent = zone;

        const text = new Instance("TextLabel");
        text.Size = new UDim2(1, 0, 1, 0);
        text.BackgroundTransparency = 1;
        text.Text = labelText;
        text.TextColor3 = Color3.fromRGB(255, 255, 255);
        text.TextScaled = true;
        text.Font = Enum.Font.RobotoMono;
        text.Parent = gui;

        zone.Touched.Connect((hit) => {
            const player = game
                .GetService("Players")
                .GetPlayerFromCharacter(hit.Parent);
            if (player) Net.sendLocal(event, player);
        });
    }

    private createBorders(totalHeight: number, parent: Instance) {
        const center = new Vector3(50, -totalHeight / 2, 0);
        const size = new Vector3(100, totalHeight, 100);

        const makeWall = (cf: CFrame, s: Vector3) => {
            const p = new Instance("Part");
            p.Size = s;
            p.CFrame = cf;
            p.Anchored = true;
            p.Material = Enum.Material.Slate;
            p.Color = Color3.fromRGB(50, 50, 50);
            p.Parent = parent;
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

                const radius = size / 2;
                const padding = radius + 8;
                const voxelRegion = new Region3(
                    pos.sub(new Vector3(padding, padding, padding)),
                    pos.add(new Vector3(padding, padding, padding)),
                ).ExpandToGrid(4);

                const [m, o] = this.terrain.ReadVoxels(voxelRegion, 4);
                const sizeX = m.Size.X;
                const sizeY = m.Size.Y;
                const sizeZ = m.Size.Z;

                const backupM = table.create(sizeX) as Enum.Material[][][];
                const backupO = table.create(sizeX) as number[][][];
                const changedIndices: Vector3[] = [];
                const minCorner = voxelRegion.CFrame.Position.sub(
                    voxelRegion.Size.mul(0.5),
                );

                let totalYield = 0;
                let tooToughCount = 0;

                for (let x = 0; x < sizeX; x++) {
                    backupM[x] = table.create(sizeY);
                    backupO[x] = table.create(sizeY);
                    for (let y = 0; y < sizeY; y++) {
                        backupM[x][y] = table.create(sizeZ);
                        backupO[x][y] = table.create(sizeZ);
                        for (let z = 0; z < sizeZ; z++) {
                            const currentMat = m[x][y][z];
                            backupM[x][y][z] = currentMat;
                            backupO[x][y][z] = o[x][y][z];

                            if (currentMat === Enum.Material.Air) continue;

                            const voxelPos = minCorner.add(
                                new Vector3(x * 4 + 2, y * 4 + 2, z * 4 + 2),
                            );
                            const d = voxelPos.sub(pos).Magnitude;
                            const threshold =
                                (radius + 2.5) * (0.8 + math.random() * 0.5);

                            if (d < threshold) {
                                const req =
                                    this.materialToughness.get(currentMat) || 0;
                                if (toughness >= req) {
                                    const layerData = TERRAIN_LAYERS.find(
                                        (l) => l.material === currentMat.Name,
                                    );
                                    totalYield += layerData
                                        ? layerData.yield
                                        : 0;

                                    m[x][y][z] = Enum.Material.Air;
                                    o[x][y][z] = 0;
                                    changedIndices.push(new Vector3(x, y, z));
                                } else {
                                    tooToughCount++;
                                }
                            }
                        }
                    }
                }

                for (let x = 1; x < sizeX - 1; x++) {
                    for (let y = 1; y < sizeY - 1; y++) {
                        for (let z = 1; z < sizeZ - 1; z++) {
                            if (m[x][y][z] === Enum.Material.Air) continue;
                            let neighborCount = 0;
                            for (let nx = -1; nx <= 1; nx++) {
                                for (let ny = -1; ny <= 1; ny++) {
                                    for (let nz = -1; nz <= 1; nz++) {
                                        if (nx === 0 && ny === 0 && nz === 0)
                                            continue;
                                        if (o[x + nx][y + ny][z + nz] > 0)
                                            neighborCount++;
                                    }
                                }
                            }
                            if (neighborCount < 3) {
                                m[x][y][z] = Enum.Material.Air;
                                o[x][y][z] = 0;
                            }
                        }
                    }
                }

                if (changedIndices.size() > 0) {
                    Net.sendToClient(player, "ClaimMinerals", totalYield);
                    this.terrain.WriteVoxels(voxelRegion, 4, m, o);
                    task.delay(REGEN_DELAY, () => {
                        const [currM, currO] = this.terrain.ReadVoxels(
                            voxelRegion,
                            4,
                        );
                        for (const idx of changedIndices) {
                            if (
                                currM[idx.X][idx.Y][idx.Z] === Enum.Material.Air
                            ) {
                                currM[idx.X][idx.Y][idx.Z] =
                                    backupM[idx.X][idx.Y][idx.Z];
                                currO[idx.X][idx.Y][idx.Z] =
                                    backupO[idx.X][idx.Y][idx.Z];
                            }
                        }
                        this.terrain.WriteVoxels(voxelRegion, 4, currM, currO);
                    });
                } else if (tooToughCount > 0) {
                    Net.sendToClient(
                        player,
                        "NotifyFail",
                        "This ground is too tough!",
                    );
                }
            },
        );
    }
}
