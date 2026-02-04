import { DataStoreService, Players } from "@rbxts/services";
import { Net } from "../../shared/Modules/packages/Net";
import { SHOP_ITEMS } from "../../shared/Data/Shop/ShopData";
import { InventoryService } from "./InventoryService";

interface PlayerData {
    gold: number;
    ownedItems: string[];
    backpackLimit: number;
}

const DEFAULT_DATA: PlayerData = {
    gold: 0,
    ownedItems: ["WoodShovel", "DynamiteStick"],
    backpackLimit: 100,
};

export class CurrencyService {
    private store = DataStoreService.GetDataStore("PlayerData");
    private profiles = new Map<Player, PlayerData>();

    public init() {
        Players.PlayerAdded.Connect((player) => this.loadData(player));
        Players.PlayerRemoving.Connect((player) => this.saveData(player));
        game.BindToClose(() =>
            Players.GetPlayers().forEach((p) => this.saveData(p)),
        );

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
                const data = this.profiles.get(player);

                if (item && data && data.gold >= item.price) {
                    data.gold -= item.price;

                    if (item.category === "Upgrades") {
                        data.backpackLimit = item.amount || data.backpackLimit;
                        Net.sendToClient(
                            player,
                            "UpgradeBackpack",
                            data.backpackLimit,
                        );
                    } else if (item.toolName) {
                        data.ownedItems.push(item.toolName);
                        new InventoryService().giveTool(player, item.toolName);
                    }

                    this.updateLeaderstats(player, data.gold);
                }
            },
        );
    }

    private async loadData(player: Player) {
        const [success, result] = pcall(() =>
            this.store.GetAsync(tostring(player.UserId)),
        );
        const data = (
            success && result ? result : { ...DEFAULT_DATA }
        ) as PlayerData;

        this.profiles.set(player, data);
        this.createLeaderstats(player, data.gold);

        player.CharacterAdded.Connect(() => {
            const inv = new InventoryService();
            data.ownedItems.forEach((tool) => inv.giveTool(player, tool));
            Net.sendToClient(player, "UpgradeBackpack", data.backpackLimit);
        });

        if (player.Character) {
            const inv = new InventoryService();
            data.ownedItems.forEach((tool) => inv.giveTool(player, tool));
            Net.sendToClient(player, "UpgradeBackpack", data.backpackLimit);
        }
    }

    private async saveData(player: Player) {
        const data = this.profiles.get(player);
        if (data) {
            pcall(() => this.store.SetAsync(tostring(player.UserId), data));
        }
    }

    private createLeaderstats(player: Player, goldValue: number) {
        const stats = new Instance("Folder");
        stats.Name = "leaderstats";
        stats.Parent = player;
        const gold = new Instance("IntValue");
        gold.Name = "Gold";
        gold.Value = goldValue;
        gold.Parent = stats;
    }

    private updateLeaderstats(player: Player, amount: number) {
        const gold = player
            .FindFirstChild("leaderstats")
            ?.FindFirstChild("Gold") as IntValue;
        if (gold) gold.Value = amount;
    }

    private addGold(player: Player, amount: number) {
        const data = this.profiles.get(player);
        if (data) {
            data.gold += amount;
            this.updateLeaderstats(player, data.gold);
        }
    }
}
