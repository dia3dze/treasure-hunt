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
        const player = game.GetService("Players").LocalPlayer;
        const character = player.Character;
        if (!character) return;

        const hrp = character.WaitForChild("HumanoidRootPart") as Part;
        const lookDir = hrp.CFrame.LookVector;

        const sphere = new Instance("Part");
        sphere.Shape = Enum.PartType.Ball;
        sphere.Anchored = true;
        sphere.Parent = game.Workspace;
        sphere.Size = new Vector3(this.digArea, this.digArea, this.digArea);
        sphere.Position = hrp.Position.add(lookDir.mul(this.activeDistance));

        game.GetService("Debris").AddItem(sphere, 1);
        print("the shovel was clicked");
    }
}
