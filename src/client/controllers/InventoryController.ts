import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";

export class InventoryController {
    private trackedTools = new Set<Instance>();

    init() {
        const player = game.GetService("Players").LocalPlayer;
        const handleChild = (child: Instance) => this.checkTool(child);

        player.CharacterAdded.Connect((char) => {
            char.ChildAdded.Connect(handleChild);
            char.GetChildren().forEach(handleChild);
        });

        const backpack = player.WaitForChild("Backpack");
        backpack.ChildAdded.Connect(handleChild);
        backpack.GetChildren().forEach(handleChild);
    }

    private checkTool(instance: Instance) {
        if (
            instance.IsA("Tool") &&
            instance.Name === "WoodShovel" &&
            !this.trackedTools.has(instance)
        ) {
            this.trackedTools.add(instance);
            new WoodShovel(instance);
        }
    }
}
