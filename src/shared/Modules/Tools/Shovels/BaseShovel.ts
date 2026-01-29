export abstract class BaseShovel {
    private player: Player = game.GetService("Players").LocalPlayer;

    private tool: Tool;
    protected abstract digArea: number;
    protected abstract activeDistance: number;

    constructor(toolInstance: Tool) {
        this.tool = toolInstance;
        this.connectTool();
    }

    protected connectTool() {
        this.tool.Activated.Connect(() => this.onToolActivated());
    }

    protected onToolActivated(): void {
        const hrp = this.player
            .WaitForChild("Character")
            .WaitForChild("HumanoidRootPart") as Part;

        const lookDir = hrp.CFrame.LookVector;

        const sphere = new Instance("Part");
        sphere.Shape = Enum.PartType.Ball;
        sphere.Anchored = true;
        sphere.Color = Color3.fromHex("#fff");
        sphere.Transparency = 0.5;
        sphere.Size = new Vector3(this.digArea, this.digArea, this.digArea);

        sphere.Position = hrp.Position.add(lookDir.mul(this.activeDistance));

        sphere.Parent = game.GetService("Workspace");
    }
}
