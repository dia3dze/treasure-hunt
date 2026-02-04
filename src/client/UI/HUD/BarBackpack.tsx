import Roact from "@rbxts/roact";

interface Props {
    current: number;
    limit: number;
}

export function BarBackpack(props: Props): Roact.Element {
    const progress = math.clamp(props.current / props.limit, 0, 1);
    const isFull = props.current >= props.limit;

    return Roact.createElement(
        "ScreenGui",
        {
            ResetOnSpawn: false,
            DisplayOrder: 5,
        },
        {
            Background: Roact.createElement(
                "Frame",
                {
                    Size: new UDim2(0.4, 0, 0.035, 0),
                    Position: new UDim2(0.5, 0, 0.88, 0),
                    AnchorPoint: new Vector2(0.5, 1),
                    BackgroundColor3: Color3.fromRGB(0, 0, 0),
                    BorderSizePixel: 0,
                },
                {
                    UICorner: Roact.createElement("UICorner", {
                        CornerRadius: new UDim(0, 8),
                    }),

                    Fill: Roact.createElement(
                        "Frame",
                        {
                            Size: new UDim2(progress, 0, 1, 0),
                            BackgroundColor3: isFull
                                ? Color3.fromRGB(255, 50, 50)
                                : Color3.fromRGB(50, 255, 50),
                            BorderSizePixel: 0,
                        },
                        {
                            UICorner: Roact.createElement("UICorner", {
                                CornerRadius: new UDim(0, 8),
                            }),
                        },
                    ),

                    StatusText: Roact.createElement(
                        "TextLabel",
                        {
                            Text: `${props.current} / ${props.limit}`,
                            Size: new UDim2(1, 0, 1, 0),
                            BackgroundTransparency: 1,
                            TextColor3: Color3.fromRGB(255, 255, 255),
                            TextScaled: true,
                            Font: Enum.Font.RobotoMono,
                            ZIndex: 2,
                        },
                        {
                            UIStroke: Roact.createElement("UIStroke", {
                                Thickness: 2,
                                Color: Color3.fromRGB(0, 0, 0),
                            }),
                        },
                    ),
                },
            ),
        },
    );
}
