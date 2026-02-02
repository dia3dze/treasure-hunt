import { Net } from "../../packages/Net";

export abstract class BaseShovel {
    protected abstract digArea: number;
    protected abstract activeDistance: number;
    protected abstract toughness: number;
    protected tool: Tool;

    constructor(toolInstance: Tool) {
        this.tool = toolInstance;
        this.connectTool();
    }

    protected connectTool() {
        this.tool.Activated.Connect(() => this.onToolActivated());
    }

    protected onToolActivated(): void {
        const player = game.GetService("Players").LocalPlayer;
        const mouse = player.GetMouse();
        const targetPos = mouse.Hit?.Position;
        const hrp = player.Character?.FindFirstChild(
            "HumanoidRootPart",
        ) as Part;

        if (!targetPos || !hrp) return;
        if (hrp.Position.sub(targetPos).Magnitude > this.activeDistance) return;

        Net.sendToServer(
            "Dig",
            targetPos,
            this.digArea,
            this.activeDistance,
            this.toughness,
        );
    }
}
