export class InventoryService {
    init() {}

    public giveTool(player: Player, toolName: string) {
        const backpack = player.FindFirstChild("Backpack");
        const toolsFolder = game
            .GetService("ReplicatedStorage")
            .WaitForChild("Tools");

        if (backpack && backpack.FindFirstChild(toolName)) return;

        const toolModel = toolsFolder.FindFirstChild(toolName, true);
        if (toolModel && backpack) {
            toolModel.Clone().Parent = backpack;
        }
    }
}
