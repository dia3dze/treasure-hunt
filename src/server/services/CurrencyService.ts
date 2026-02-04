import { Net } from "../../shared/Modules/packages/Net";
import { SHOP_ITEMS } from "../../shared/Data/Shop/ShopData";
import { InventoryService } from "./InventoryService";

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

        Net.onLocalEvent("OnShopZoneTouched", (player: Player) => {
            Net.sendToClient(player, "OpenShop");
        });

        Net.onServerEvent("FinalizeSell", (player: Player, amount: number) => {
            if (!amount || amount <= 0) return;
            this.addGold(player, amount);
            Net.sendToClient(player, "NotifySell", amount);
        });

        Net.onServerEvent(
            "ProcessPurchase",
            (player: Player, itemName: string) => {
                const item = SHOP_ITEMS.find((i) => i.name === itemName);
                const gold = this.wallets.get(player) || 0;

                if (item && gold >= item.price) {
                    this.wallets.set(player, gold - item.price);
                    this.updateLeaderstats(player, gold - item.price);

                    if (item.category === "Upgrades") {
                        Net.sendToClient(
                            player,
                            "UpgradeBackpack",
                            item.amount,
                        );
                    } else if (item.toolName) {
                        const inv = new InventoryService();
                        inv.giveTool(player, item.toolName);
                    }
                }
            },
        );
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

    private addGold(player: Player, amount: number) {
        const current = this.wallets.get(player) || 0;
        this.wallets.set(player, current + amount);
        this.updateLeaderstats(player, current + amount);
    }
}
