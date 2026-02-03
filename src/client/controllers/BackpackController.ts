import { Net } from "../../shared/Modules/packages/Net";
import TERRAIN_DATA from "../../shared/Data/Terrain/TerrainLayers.json";

export class BackpackController {
    public init() {
        this.connectEvents();
    }

    private connectEvents() {
        Net.onClientEvent(
            "ClaimMinerals",
            (minedInfo: Record<string, number>) => {
                let mineralsYielded = 0;
                for (const [terrainType, terrainMinedVolume] of pairs(
                    minedInfo,
                )) {
                    let baseYield = this.getYieldCount(terrainType);
                    mineralsYielded += terrainMinedVolume;
                }
                print("TODO: add the minerals to players backpack");
                print(
                    `TODO: make a display gui that tells players they mined ${mineralsYielded} minerals`,
                );
            },
        );
    }

    private getYieldCount(terrainType: string): number {
        for (const i of TERRAIN_DATA) {
            if (i.material === terrainType) {
                return i.yield;
            }
        }
        return 0;
    }
}
