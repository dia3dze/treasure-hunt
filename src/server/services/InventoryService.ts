import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";
import { DynamiteStick } from "../../shared/Modules/Tools/bombs/DynamiteStick";

export class InventoryService {
    // private readonly STARTING_TOOLS = ["WoodShovel", "DynamiteStick"];

    private readonly STARTING_TOOLS = [
        "WoodShovel",
        "DynamiteStick",
        "DynamiteStack",
        "KegBomb",
        "HandGranade",
        "DemolitionCharge",
    ];

    init() {
        game.GetService("Players").PlayerAdded.Connect((player) => {
            player.CharacterAdded.Connect(() =>
                this.giveDefaultInventory(player),
            );
        });
    }

    private giveDefaultInventory(player: Player) {
        const backpack = player.WaitForChild("Backpack");
        const toolsFolder = game
            .GetService("ReplicatedStorage")
            .WaitForChild("Tools");

        for (const toolName of this.STARTING_TOOLS) {
            const toolModel = toolsFolder.FindFirstChild(toolName, true);
            if (toolModel) {
                toolModel.Clone().Parent = backpack;
            }
        }
    }
}
