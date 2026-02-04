import { Net } from "../../shared/Modules/packages/Net";

export class BackpackController {
    private backpack: number = 0;
    private backpackLimit: number = 100;

    public init() {
        this.connectEvents();
        Net.sendLocal("BackpackUpdated", this.backpack, this.backpackLimit);
    }

    private deposit(ammount: number) {
        const added =
            this.backpack + ammount <= this.backpackLimit
                ? ammount
                : this.backpackLimit - this.backpack;
        this.backpack =
            this.backpack + ammount <= this.backpackLimit
                ? this.backpack + ammount
                : this.backpackLimit;

        Net.sendLocal("DepositedMinerals", added);
        Net.sendLocal("BackpackUpdated", this.backpack, this.backpackLimit);
    }

    private widthdraw(): number {
        const ammount = this.backpack;
        this.backpack = 0;
        Net.sendLocal("BackpackUpdated", this.backpack, this.backpackLimit);
        return ammount;
    }

    private connectEvents() {
        Net.onClientEvent("ClaimMinerals", (yieldedMinerals: number) => {
            this.deposit(yieldedMinerals);
        });

        Net.onClientEvent("RequestWithdraw", () => {
            const amount = this.widthdraw();
            if (amount > 0) Net.sendToServer("FinalizeSell", amount);
        });

        Net.onClientEvent("UpgradeBackpack", (newLimit: number) => {
            this.backpackLimit = newLimit;
            Net.sendLocal("BackpackUpdated", this.backpack, this.backpackLimit);
        });
    }
}
