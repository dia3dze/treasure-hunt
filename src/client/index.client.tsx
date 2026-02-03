import { InventoryController } from "./controllers/InventoryController";
import { Net } from "../shared/Modules/packages/Net";
import Roact from "@rbxts/roact";
import { NotifyFail } from "./UI/PopUps/NotifyFail";
import { NotifyDeposit } from "./UI/PopUps/NotifyDeposit";
import { BackpackController } from "./controllers/BackpackController";

new InventoryController().init();
new BackpackController().init();

const playerGui = game
    .GetService("Players")
    .LocalPlayer.WaitForChild("PlayerGui") as PlayerGui;

Net.onClientEvent("NotifyFail", (message: string) => {
    const handle = Roact.mount(
        Roact.createElement(NotifyFail, { message }),
        playerGui,
    );
    task.delay(2, () => Roact.unmount(handle));
});

Net.onLocalEvent<[number]>("DepositedMinerals", (ammount) => {
    if (ammount <= 0) return;
    const element = Roact.createElement(NotifyDeposit, { ammount });
    const handle = Roact.mount(element, playerGui);
    task.delay(1.5, () => Roact.unmount(handle));
});
