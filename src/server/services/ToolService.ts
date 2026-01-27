export class ToolService {
    private replicatedStorage = game.GetService("ReplicatedStorage");

    init() {
        for (const player of game.GetService("Players").GetPlayers()) {
            this.initializePlayerInventory(player);
        }

        this.playerAddedHandler();
    }

    private playerAddedHandler() {
        game.GetService("Players").PlayerAdded.Connect((player) => {
            this.initializePlayerInventory(player);
        });
    }

    private initializePlayerInventory(player: Player) {
        player.CharacterAdded.Connect(() => {
            const tool = this.replicatedStorage
                .WaitForChild("Tools")
                .WaitForChild("WoodShovel") as Tool;

            const toolClone = tool.Clone();
            toolClone.Parent = player.WaitForChild("Backpack");

            toolClone.Activated.Connect(() => {
                print("hello");
            });
        });
    }
}
