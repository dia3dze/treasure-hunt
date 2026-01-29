import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";

export class InventoryController {
    init() {
        const player = game.GetService("Players").LocalPlayer;

        player.ChildAdded.Connect((child) => this.checkTool(child));
        const backpack = player.WaitForChild("Backpack");
        backpack.ChildAdded.Connect((child) => this.checkTool(child));

        backpack.GetChildren().forEach((child) => this.checkTool(child));
    }

    private checkTool(instance: Instance) {
        if (instance.IsA("Tool") && instance.Name === "WoodShovel") {
            new WoodShovel(instance);
        }
    }
}
