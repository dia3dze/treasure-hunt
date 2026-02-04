import Roact from "@rbxts/roact";
import { SHOP_ITEMS, ShopItem } from "../../../shared/Data/Shop/ShopData";
import { Net } from "../../../shared/Modules/packages/Net";

interface Props {
    onClose: () => void;
}

interface State {
    tab: "Shovels" | "Explosives" | "Upgrades";
}

function ShopItemCard(props: { item: ShopItem }): Roact.Element {
    return Roact.createElement(
        "Frame",
        {
            BackgroundColor3: Color3.fromRGB(60, 60, 60),
        },
        {
            UICorner: Roact.createElement("UICorner", {
                CornerRadius: new UDim(0, 8),
            }),
            Title: Roact.createElement("TextLabel", {
                Text: props.item.name,
                Size: new UDim2(1, 0, 0.4, 0),
                BackgroundTransparency: 1,
                TextColor3: Color3.fromRGB(255, 255, 255),
                TextScaled: true,
                Font: Enum.Font.RobotoMono,
            }),
            BuyButton: Roact.createElement(
                "TextButton",
                {
                    Text: `$${props.item.price}`,
                    Size: new UDim2(0.8, 0, 0.3, 0),
                    Position: new UDim2(0.1, 0, 0.6, 0),
                    BackgroundColor3: Color3.fromRGB(0, 180, 80),
                    TextColor3: Color3.fromRGB(255, 255, 255),
                    Font: Enum.Font.RobotoMono,
                    TextScaled: true,
                    [Roact.Event.Activated]: () =>
                        Net.sendToServer("ProcessPurchase", props.item.name),
                },
                {
                    UICorner: Roact.createElement("UICorner", {
                        CornerRadius: new UDim(0, 4),
                    }),
                },
            ),
        },
    );
}

export class ShopGui extends Roact.Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.setState({ tab: "Shovels" });
    }

    render() {
        const items: Record<string, Roact.Element> = {
            UIGridLayout: Roact.createElement("UIGridLayout", {
                CellSize: new UDim2(0, 150, 0, 120),
                SortOrder: Enum.SortOrder.LayoutOrder,
                CellPadding: new UDim2(0, 10, 0, 10),
            }),
        };

        SHOP_ITEMS.filter((i) => i.category === this.state.tab).forEach(
            (item) => {
                items[item.name] = Roact.createElement(ShopItemCard, { item });
            },
        );

        return Roact.createElement(
            "ScreenGui",
            { ResetOnSpawn: false, DisplayOrder: 10 },
            {
                Main: Roact.createElement(
                    "Frame",
                    {
                        Size: new UDim2(0.6, 0, 0.7, 0),
                        Position: new UDim2(0.5, 0, 0.5, 0),
                        AnchorPoint: new Vector2(0.5, 0.5),
                        BackgroundColor3: Color3.fromRGB(35, 35, 35),
                    },
                    {
                        UICorner: Roact.createElement("UICorner", {
                            CornerRadius: new UDim(0, 12),
                        }),
                        Close: Roact.createElement(
                            "TextButton",
                            {
                                Text: "X",
                                Size: new UDim2(0, 30, 0, 30),
                                Position: new UDim2(1, -5, 0, 5),
                                AnchorPoint: new Vector2(1, 0),
                                BackgroundColor3: Color3.fromRGB(200, 50, 50),
                                TextColor3: Color3.fromRGB(255, 255, 255),
                                TextSize: 20,
                                ZIndex: 10,
                                [Roact.Event.Activated]: () =>
                                    this.props.onClose(),
                            },
                            {
                                UICorner: Roact.createElement("UICorner", {
                                    CornerRadius: new UDim(1, 0),
                                }),
                            },
                        ),
                        Tabs: Roact.createElement(
                            "Frame",
                            {
                                Size: new UDim2(0.9, 0, 0.1, 0),
                                Position: new UDim2(0.05, 0, 0.05, 0),
                                BackgroundTransparency: 1,
                            },
                            {
                                Layout: Roact.createElement("UIListLayout", {
                                    FillDirection:
                                        Enum.FillDirection.Horizontal,
                                    Padding: new UDim(0, 10),
                                }),
                                Shovels: Roact.createElement(
                                    "TextButton",
                                    {
                                        Text: "Shovels",
                                        Size: new UDim2(0.3, 0, 1, 0),
                                        BackgroundColor3:
                                            this.state.tab === "Shovels"
                                                ? Color3.fromRGB(80, 80, 80)
                                                : Color3.fromRGB(50, 50, 50),
                                        TextColor3: Color3.fromRGB(
                                            255,
                                            255,
                                            255,
                                        ),
                                        [Roact.Event.Activated]: () =>
                                            this.setState({ tab: "Shovels" }),
                                    },
                                    {
                                        UICorner: Roact.createElement(
                                            "UICorner",
                                            { CornerRadius: new UDim(0, 4) },
                                        ),
                                    },
                                ),
                                Explosives: Roact.createElement(
                                    "TextButton",
                                    {
                                        Text: "Explosives",
                                        Size: new UDim2(0.3, 0, 1, 0),
                                        BackgroundColor3:
                                            this.state.tab === "Explosives"
                                                ? Color3.fromRGB(80, 80, 80)
                                                : Color3.fromRGB(50, 50, 50),
                                        TextColor3: Color3.fromRGB(
                                            255,
                                            255,
                                            255,
                                        ),
                                        [Roact.Event.Activated]: () =>
                                            this.setState({
                                                tab: "Explosives",
                                            }),
                                    },
                                    {
                                        UICorner: Roact.createElement(
                                            "UICorner",
                                            { CornerRadius: new UDim(0, 4) },
                                        ),
                                    },
                                ),
                                Upgrades: Roact.createElement(
                                    "TextButton",
                                    {
                                        Text: "Upgrades",
                                        Size: new UDim2(0.3, 0, 1, 0),
                                        BackgroundColor3:
                                            this.state.tab === "Upgrades"
                                                ? Color3.fromRGB(80, 80, 80)
                                                : Color3.fromRGB(50, 50, 50),
                                        TextColor3: Color3.fromRGB(
                                            255,
                                            255,
                                            255,
                                        ),
                                        [Roact.Event.Activated]: () =>
                                            this.setState({ tab: "Upgrades" }),
                                    },
                                    {
                                        UICorner: Roact.createElement(
                                            "UICorner",
                                            { CornerRadius: new UDim(0, 4) },
                                        ),
                                    },
                                ),
                            },
                        ),
                        Scroll: Roact.createElement(
                            "ScrollingFrame",
                            {
                                Size: new UDim2(0.9, 0, 0.75, 0),
                                Position: new UDim2(0.5, 0, 0.6, 0),
                                AnchorPoint: new Vector2(0.5, 0.5),
                                BackgroundTransparency: 1,
                                CanvasSize: new UDim2(0, 0, 0, 0),
                                AutomaticCanvasSize: Enum.AutomaticSize.Y,
                                ScrollBarThickness: 4,
                            },
                            items,
                        ),
                    },
                ),
            },
        );
    }
}
