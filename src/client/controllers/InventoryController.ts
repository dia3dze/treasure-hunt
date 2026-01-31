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

// old logic, revert if not work

// import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";
// import { KegBomb } from "../../shared/Modules/Tools/bombs/kegBomb";

// export class InventoryController {
//     private trackedTools = new Set<Instance>();

//     init() {
//         const player = game.GetService("Players").LocalPlayer;
//         const handleChild = (child: Instance) => this.checkTool(child);

//         player.CharacterAdded.Connect((char) => {
//             char.ChildAdded.Connect(handleChild);
//             char.GetChildren().forEach(handleChild);
//         });

//         const backpack = player.WaitForChild("Backpack");
//         backpack.ChildAdded.Connect(handleChild);
//         backpack.GetChildren().forEach(handleChild);
//     }

//     private checkTool(instance: Instance) {
//         if (
//             instance.IsA("Tool") &&
//             instance.Name === "WoodShovel" &&
//             !this.trackedTools.has(instance)
//         ) {
//             this.trackedTools.add(instance);
//             new WoodShovel(instance);
//         }
//     }
// }
