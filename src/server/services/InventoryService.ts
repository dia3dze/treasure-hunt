import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";

export class InventoryService {
    init() {
        game.GetService("Players").PlayerAdded.Connect((player) => {
            player.CharacterAdded.Connect(() => {
                this.giveDefaultInventory(player);
            });
        });
    }

    private giveDefaultInventory(player: Player) {
        const backpack = player.WaitForChild("Backpack");

        // Clone the tool from ReplicatedStorage on the SERVER
        const toolModel = game
            .GetService("ReplicatedStorage")
            .WaitForChild("Tools")
            .WaitForChild("WoodShovel")
            .Clone() as Tool;

        toolModel.Parent = backpack;
    }
}
