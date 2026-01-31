export abstract class BaseBomb {
    protected abstract digArea: number;
    protected abstract reuseDelay: number;
    protected abstract explosionDelay: number;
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

        const partPayload = this.tool.WaitForChild("Handle").Clone() as Part;
        partPayload.Parent = game.Workspace;
        partPayload.CanCollide = true;
        task.delay(this.explosionDelay, () => this.explode(partPayload));
    }

    protected explode(payload: Part): void {
        const terrain = game.Workspace.Terrain;
        terrain.FillBall(payload.Position, this.digArea, Enum.Material.Air);
        payload.Destroy();
    }
}
