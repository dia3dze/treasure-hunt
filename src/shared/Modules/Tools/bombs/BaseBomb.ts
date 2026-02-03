import { Workspace } from "@rbxts/services";
import { Net } from "../../packages/Net";

export abstract class BaseBomb {
    protected abstract digArea: number;
    protected abstract reuseDelay: number;
    protected abstract explosionDelay: number;
    protected abstract toughness: number;
    protected tool: Tool;

    private onCooldown = false;

    constructor(toolInstance: Tool) {
        this.tool = toolInstance;
        this.connectTool();
    }

    protected connectTool() {
        this.tool.Activated.Connect(() => this.onToolActivated());
    }

    protected onToolActivated(): void {
        if (this.onCooldown) return;
        this.onCooldown = true;

        task.delay(this.reuseDelay, () => (this.onCooldown = false));

        const propsFolder =
            game.Workspace.FindFirstChild("Props") ||
            new Instance("Folder", game.Workspace);
        propsFolder.Name = "Props";
        const partPayload = this.tool.WaitForChild("Handle").Clone() as Part;
        partPayload.Parent = propsFolder;
        partPayload.CanCollide = true;
        task.delay(this.explosionDelay, () => this.explode(partPayload));
    }

    protected explode(payload: Part): void {
        Net.sendToServer(
            "Dig",
            payload.Position,
            this.digArea,
            1000,
            this.toughness,
        );
        payload.Destroy();
    }
}
