import { Net } from "../../shared/Modules/packages/Net";
import TERRAIN_DATA from "../../shared/Data/Terrain/TerrainLayers.json";

export class BackpackController {
    public init() {
        this.connectEvents();
    }

    private connectEvents() {
        Net.onClientEvent("ClaimMinerals", (yieldedMinerals) => {
            print(`this many minerals were yielded: ${yieldedMinerals}`);
            print("TODO: add the minerals to players backpack");
            print(
                `TODO: make a display gui that tells players they mined ${yieldedMinerals} minerals`,
            );
        });
    }
}
