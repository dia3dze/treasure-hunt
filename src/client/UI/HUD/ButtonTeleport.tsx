import Roact from "@rbxts/roact";
import { TweenService } from "@rbxts/services";
import { Net } from "../../../shared/Modules/packages/Net";

export function ButtonTeleport(): Roact.Element {
    const tweenInfo = new TweenInfo(
        0.2,
        Enum.EasingStyle.Back,
        Enum.EasingDirection.Out,
    );

    return Roact.createElement(
        "ScreenGui",
        {
            ResetOnSpawn: false,
        },
        {
            Button: Roact.createElement(
                "TextButton",
                {
                    Text: "TELEPORT",
                    Size: new UDim2(0.25, 0, 0.08, 0),
                    Position: new UDim2(0.5, 0, 0.98, 0),
                    AnchorPoint: new Vector2(0.5, 1),
                    BackgroundColor3: Color3.fromRGB(0, 120, 255),
                    TextColor3: Color3.fromRGB(255, 255, 255),
                    Font: Enum.Font.RobotoMono,
                    TextScaled: true,

                    [Roact.Event.Activated]: () =>
                        Net.sendToServer("RequestTeleport"),

                    [Roact.Event.MouseEnter]: (rbx: TextButton) => {
                        TweenService.Create(rbx, tweenInfo, {
                            Size: new UDim2(0.28, 0, 0.09, 0),
                        }).Play();
                    },

                    [Roact.Event.MouseLeave]: (rbx: TextButton) => {
                        TweenService.Create(rbx, tweenInfo, {
                            Size: new UDim2(0.25, 0, 0.08, 0),
                        }).Play();
                    },
                },
                {
                    UICorner: Roact.createElement("UICorner", {
                        CornerRadius: new UDim(0, 12),
                    }),
                    UIStroke: Roact.createElement("UIStroke", {
                        Thickness: 3,
                        Color: Color3.fromRGB(255, 255, 255),
                    }),
                },
            ),
        },
    );
}
