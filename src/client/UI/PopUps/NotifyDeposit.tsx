import Roact from "@rbxts/roact";
import { TweenService } from "@rbxts/services";

interface Props {
    ammount: number;
}

export class NotifyDeposit extends Roact.Component<Props> {
    private label?: TextLabel;

    didMount() {
        if (!this.label) return;

        const startX = 0.5 + (math.random() * 0.2 - 0.1);
        const startY = 0.5 + (math.random() * 0.2 - 0.1);
        const startPos = new UDim2(startX, 0, startY, 0);

        this.label.Position = startPos;

        const throwInfo = new TweenInfo(
            0.5,
            Enum.EasingStyle.Cubic,
            Enum.EasingDirection.Out,
        );
        const fallInfo = new TweenInfo(
            1,
            Enum.EasingStyle.Back,
            Enum.EasingDirection.In,
        );

        const peakPos = new UDim2(startX, 0, startY - 0.4, 0);
        const groundPos = new UDim2(startX, 0, startY + 0.2, 0);

        const throwTween = TweenService.Create(this.label, throwInfo, {
            Position: peakPos,
            Rotation: math.random(-20, 20),
        });

        const fallTween = TweenService.Create(this.label, fallInfo, {
            Position: groundPos,
            TextTransparency: 1,
        });

        throwTween.Play();
        throwTween.Completed.Connect(() => {
            if (this.label) fallTween.Play();
        });
    }

    render() {
        return Roact.createElement(
            "ScreenGui",
            { ResetOnSpawn: false, IgnoreGuiInset: true },
            {
                AmountLabel: Roact.createElement(
                    "TextLabel",
                    {
                        [Roact.Ref]: (rbx: TextLabel) => (this.label = rbx),
                        Text: `+${this.props.ammount}`,
                        Font: Enum.Font.RobotoMono,
                        TextColor3: Color3.fromRGB(255, 255, 255),
                        TextSize: 80,
                        BackgroundTransparency: 1,
                        Size: new UDim2(0, 400, 0, 100),
                        Position: new UDim2(0.5, 0, 0.5, 0),
                        AnchorPoint: new Vector2(0.5, 0.5),
                    },
                    {
                        UIStroke: Roact.createElement("UIStroke", {
                            Thickness: 4,
                            Color: Color3.fromRGB(0, 0, 0),
                        }),
                    },
                ),
            },
        );
    }
}
