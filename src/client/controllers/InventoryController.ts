import { CopperShovel } from "../../shared/Modules/Tools/Shovels/CopperShovel";
import { StoneShovel } from "../../shared/Modules/Tools/Shovels/StoneShovel";
import { WoodShovel } from "../../shared/Modules/Tools/Shovels/WoodShovel";
import { SteelShovel } from "../../shared/Modules/Tools/Shovels/SteelShovel";
import { GoldShovel } from "../../shared/Modules/Tools/Shovels/GoldShovel";
import { DiamondShovel } from "../../shared/Modules/Tools/Shovels/DiamondShovel";
import { AdemantiteShovel } from "../../shared/Modules/Tools/Shovels/Ademantite";
import { DynamiteStick } from "../../shared/Modules/Tools/bombs/DynamiteStick";
import { DynamiteStack } from "../../shared/Modules/Tools/bombs/DynamiteStack";
import { HandGranade } from "../../shared/Modules/Tools/bombs/HandGranade";
import { KegBomb } from "../../shared/Modules/Tools/bombs/kegBomb";
import { DemolitionCharge } from "../../shared/Modules/Tools/bombs/DemolitionCharge";

type ToolCtor = new (tool: Tool) => unknown;

export class InventoryController {
    private trackedTools = new Set<Tool>();

    private toolMap: Record<string, ToolCtor> = {
        WoodShovel,
        StoneShovel,
        CopperShovel,
        SteelShovel,
        GoldShovel,
        DiamondShovel,
        AdemantiteShovel,
        DynamiteStick,
        DynamiteStack,
        HandGranade,
        KegBomb,
        DemolitionCharge,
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
