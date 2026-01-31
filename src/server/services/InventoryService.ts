import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";
import { KegBomb } from "../../shared/Modules/Tools/bombs/kegBomb";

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

        const shovelModel = game
            .GetService("ReplicatedStorage")
            .WaitForChild("Tools")
            .WaitForChild("WoodShovel")
            .Clone() as Tool;

        shovelModel.Parent = backpack;

        const bombModel = game
            .GetService("ReplicatedStorage")
            .WaitForChild("Tools")
            .WaitForChild("KegBomb")
            .Clone() as Tool;

        bombModel.Parent = backpack;
    }
}
