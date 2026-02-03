import Roact from "@rbxts/roact";
import { Net } from "../../../shared/Modules/packages/Net";

export function ButtonTeleport(): Roact.Element {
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
                    Size: new UDim2(0.3, 0, 0.1, 0),
                    Position: new UDim2(0.5, 0, 0.9, 0),
                    AnchorPoint: new Vector2(0.5, 1),
                    BackgroundColor3: Color3.fromRGB(0, 120, 255),
                    TextColor3: Color3.fromRGB(255, 255, 255),
                    Font: Enum.Font.RobotoMono,
                    TextScaled: true,
                    [Roact.Event.Activated]: () =>
                        Net.sendToServer("RequestTeleport"),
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
