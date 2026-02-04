import { Net } from "../../shared/Modules/packages/Net";
import { NotifyDeposit } from "../UI/PopUps/NotifyDeposit";
import { NotifyFail } from "../UI/PopUps/NotifyFail";
import { NotifySell } from "../UI/PopUps/NotifySell";
import { ButtonTeleport } from "../UI/HUD/ButtonTeleport";

import Roact from "@rbxts/roact";

export class GuiController {
    public init() {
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

        Net.onClientEvent("NotifySell", (ammount: number) => {
            if (ammount <= 0) return;
            const element = Roact.createElement(NotifySell, { ammount });
            const handle = Roact.mount(element, playerGui);
            task.delay(1.5, () => Roact.unmount(handle));
        });

        Roact.mount(Roact.createElement(ButtonTeleport), playerGui);
    }
}
