import { CopperShovel } from "../../shared/Modules/Tools/Shovels/CopperShovel";
import { StoneShovel } from "../../shared/Modules/Tools/Shovels/StoneShovel";
import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";
import { KegBomb } from "../../shared/Modules/Tools/bombs/kegBomb";

type ToolCtor = new (tool: Tool) => unknown;

export class InventoryController {
    private trackedTools = new Set<Tool>();

    private toolMap: Record<string, ToolCtor> = {
        WoodShovel,
        KegBomb,
    };

    init() {
        const player = game.GetService("Players").LocalPlayer;

        const observe = (container: Instance) => {
            container.ChildAdded.Connect((child) => this.tryRegister(child));
            container.GetChildren().forEach((child) => this.tryRegister(child));
        };

        player.CharacterAdded.Connect(observe);
        if (player.Character) observe(player.Character);

        observe(player.WaitForChild("Backpack"));
    }

    private tryRegister(instance: Instance) {
        if (!instance.IsA("Tool")) return;
        if (this.trackedTools.has(instance)) return;

        const ToolClass = this.toolMap[instance.Name];
        if (!ToolClass) return;

        this.trackedTools.add(instance);
        new ToolClass(instance);
    }
}
