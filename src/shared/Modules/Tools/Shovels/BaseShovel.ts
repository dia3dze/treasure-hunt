export abstract class BaseShovel {
    protected abstract digArea: number;
    protected abstract activeDistance: number;
    protected tool: Tool;

    constructor(toolInstance: Tool) {
        this.tool = toolInstance;
        this.connectTool();
    }

    protected connectTool() {
        this.tool.Activated.Connect(() => this.onToolActivated());
    }

    protected onToolActivated(): void {
        const terrain = game.Workspace.Terrain;
        const player = game.GetService("Players").LocalPlayer;
        const mouse = player.GetMouse();

        const targetPos = mouse.Hit.Position;
        const hrp = player.Character?.WaitForChild("HumanoidRootPart") as Part;
        const distance = hrp.Position.sub(targetPos).Magnitude;

        if (distance > this.activeDistance) return;

        terrain.FillBall(targetPos, this.digArea, Enum.Material.Air);

        // const sphere = new Instance("Part");
        // sphere.Shape = Enum.PartType.Ball;
        // sphere.Anchored = true;
        // sphere.Size = new Vector3(this.digArea, this.digArea, this.digArea);
        // sphere.Position = targetPos;
        // sphere.CanCollide = false;
        // sphere.CanTouch = false;
        // sphere.Parent = game.Workspace;
        // game.GetService("Debris").AddItem(sphere, 1);
    }
}
