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
        print(
            `TODO: add a interface telling player their backpack added some stuffz`,
        );
    }

    private widthdraw() {
        this.backpack = 0;
        print("the backpack was emptied");
    }

    private connectEvents() {
        Net.onClientEvent("ClaimMinerals", (yieldedMinerals: number) => {
            this.deposit(yieldedMinerals);
        });
    }
}
