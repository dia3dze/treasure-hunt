import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";
import { DynamiteStick } from "../../shared/Modules/Tools/bombs/DynamiteStick";

export class InventoryService {
    private readonly STARTING_TOOLS = ["WoodShovel", "DynamiteStick"];

    init() {
        game.GetService("Players").PlayerAdded.Connect((player) => {
            player.CharacterAdded.Connect(() =>
                this.giveDefaultInventory(player),
            );
        });
    }

    private giveDefaultInventory(player: Player) {
        for (const toolName of this.STARTING_TOOLS) {
            this.giveTool(player, toolName);
        }
    }

    public giveTool(player: Player, toolName: string) {
        const backpack = player.FindFirstChild("Backpack");
        const toolsFolder = game
            .GetService("ReplicatedStorage")
            .WaitForChild("Tools");
        const toolModel = toolsFolder.FindFirstChild(toolName, true);
        if (toolModel && backpack) {
            toolModel.Clone().Parent = backpack;
        }
    }
}
