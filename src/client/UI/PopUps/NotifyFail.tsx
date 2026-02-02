import Roact from "@rbxts/roact";

interface Props {
    message: string;
}

export function NotifyFail(props: Props): Roact.Element {
    return Roact.createElement(
        "ScreenGui",
        {
            IgnoreGuiInset: true,
            ResetOnSpawn: false,
            DisplayOrder: 100,
        },
        {
            MessageLabel: Roact.createElement(
                "TextLabel",
                {
                    Text: props.message,
                    Size: new UDim2(0, 400, 0, 60),
                    Position: new UDim2(0.5, 0, 0.3, 0),
                    AnchorPoint: new Vector2(0.5, 0.5),
                    BackgroundColor3: Color3.fromRGB(20, 20, 20),
                    BackgroundTransparency: 0.8,
                    TextColor3: Color3.fromRGB(255, 50, 50),
                    TextSize: 24,
                    Font: Enum.Font.GothamBold,
                },
                {
                    Corner: Roact.createElement("UICorner", {
                        CornerRadius: new UDim(0, 10),
                    }),
                },
            ),
        },
    );
}
