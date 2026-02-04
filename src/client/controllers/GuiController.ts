import { Net } from "../../shared/Modules/packages/Net";
import { NotifyDeposit } from "../UI/PopUps/NotifyDeposit";
import { NotifyFail } from "../UI/PopUps/NotifyFail";
import { NotifySell } from "../UI/PopUps/NotifySell";
import { ButtonTeleport } from "../UI/HUD/ButtonTeleport";
import { BarBackpack } from "../UI/HUD/BarBackpack";

import Roact from "@rbxts/roact";

export class GuiController {
    private barHandle?: Roact.Tree;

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

        Net.onLocalEvent<[number, number]>(
            "BackpackUpdated",
            (current, limit) => {
                if (this.barHandle) Roact.unmount(this.barHandle);
                this.barHandle = Roact.mount(
                    Roact.createElement(BarBackpack, { current, limit }),
                    playerGui,
                );
            },
        );

        Roact.mount(Roact.createElement(ButtonTeleport), playerGui);
    }
}
