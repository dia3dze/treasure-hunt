import { Net } from "../../shared/Modules/packages/Net";
import { NotifyDeposit } from "../UI/PopUps/NotifyDeposit";
import { NotifyFail } from "../UI/PopUps/NotifyFail";
import { NotifySell } from "../UI/PopUps/NotifySell";
import { ButtonTeleport } from "../UI/HUD/ButtonTeleport";
import { BarBackpack } from "../UI/HUD/BarBackpack";
import { ShopGui } from "../UI/Shop/ShopGui";

import Roact from "@rbxts/roact";

export class GuiController {
    private barHandle?: Roact.Tree;
    private shopHandle?: Roact.Tree;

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
            const handle = Roact.mount(
                Roact.createElement(NotifyDeposit, { ammount }),
                playerGui,
            );
            task.delay(1.5, () => Roact.unmount(handle));
        });

        Net.onClientEvent("NotifySell", (ammount: number) => {
            if (ammount <= 0) return;
            const handle = Roact.mount(
                Roact.createElement(NotifySell, { ammount }),
                playerGui,
            );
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

        Net.onClientEvent("OpenShop", () => {
            if (this.shopHandle) return;
            this.shopHandle = Roact.mount(
                Roact.createElement(ShopGui, {
                    onClose: () => {
                        if (this.shopHandle) {
                            Roact.unmount(this.shopHandle);
                            this.shopHandle = undefined;
                        }
                    },
                }),
                playerGui,
            );
        });

        Roact.mount(Roact.createElement(ButtonTeleport), playerGui);
    }
}
