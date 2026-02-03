import { Net } from "../../shared/Modules/packages/Net";

export class TeleportService {
    public init() {
        this.setupEvents();
    }

    private setupEvents() {
        Net.onServerEvent("RequestTeleport", (player: Player) => {
            const char = player.Character;
            const hrp = char?.FindFirstChild("HumanoidRootPart") as Part;
            if (hrp) {
                hrp.CFrame = new CFrame(new Vector3(-75, 5, 0));
            }
        });
    }
}
