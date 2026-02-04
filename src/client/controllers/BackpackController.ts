import { Net } from "../../shared/Modules/packages/Net";

export class BackpackController {
    private backpack: number = 0;
    private backpackLimit: number = 100;

    public init() {
        this.connectEvents();
    }

    private deposit(ammount: number) {
        this.backpack =
            this.backpack + ammount <= this.backpackLimit
                ? this.backpack + ammount
                : this.backpackLimit;
        Net.sendLocal("DepositedMinerals", ammount);
    }

    private widthdraw(): number {
        const ammount = this.backpack;
        this.backpack = 0;
        return ammount;
    }

    private connectEvents() {
        Net.onClientEvent("ClaimMinerals", (yieldedMinerals: number) => {
            this.deposit(yieldedMinerals);
        });

        Net.onClientEvent("RequestWithdraw", () => {
            const amount = this.widthdraw();
            if (amount > 0) {
                Net.sendToServer("FinalizeSell", amount);
            }
        });
    }
}
