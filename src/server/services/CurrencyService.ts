import { Net } from "../../shared/Modules/packages/Net";

export class CurrencyService {
    private wallets = new Map<Player, number>();

    public init() {
        game.GetService("Players").PlayerAdded.Connect((player) => {
            this.wallets.set(player, 0);
            this.createLeaderstats(player);
        });

        Net.onLocalEvent("OnSellZoneTouched", (player: Player) => {
            Net.sendToClient(player, "RequestWithdraw");
        });

        Net.onServerEvent("FinalizeSell", (player: Player, amount: number) => {
            if (!amount || amount <= 0) return;

            const currentGold = this.wallets.get(player) || 0;
            const reward = amount * 1;
            const newTotal = currentGold + reward;

            this.wallets.set(player, newTotal);
            this.updateLeaderstats(player, newTotal);

            Net.sendToClient(player, "NotifySell", reward);
        });
    }

    private createLeaderstats(player: Player) {
        const stats = new Instance("Folder");
        stats.Name = "leaderstats";
        stats.Parent = player;

        const gold = new Instance("IntValue");
        gold.Name = "Gold";
        gold.Value = 0;
        gold.Parent = stats;
    }

    private updateLeaderstats(player: Player, amount: number) {
        const gold = player
            .FindFirstChild("leaderstats")
            ?.FindFirstChild("Gold") as IntValue;
        if (gold) gold.Value = amount;
    }
}
