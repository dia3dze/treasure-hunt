import { ReplicatedStorage, RunService } from "@rbxts/services";

type SCallback = (p: Player, ...a: unknown[]) => void;
type CCallback = (...a: unknown[]) => void;

export class Net {
    private static remote: RemoteEvent;
    private static sMap = new Map<string, SCallback>();
    private static cMap = new Map<string, CCallback>();

    static {
        const f =
            ReplicatedStorage.FindFirstChild("Net") || new Instance("Folder");
        f.Name = "Net";
        f.Parent = ReplicatedStorage;

        if (RunService.IsServer()) {
            this.remote =
                (f.FindFirstChild("Dispatcher") as RemoteEvent) ||
                new Instance("RemoteEvent");
            this.remote.Name = "Dispatcher";
            this.remote.Parent = f;
            (
                this.remote.OnServerEvent as RBXScriptSignal<
                    (p: Player, id: string, ...a: unknown[]) => void
                >
            ).Connect((p, id, ...a) => {
                const cb = this.sMap.get(id);
                if (cb) cb(p, ...a);
            });
        } else {
            this.remote = f.WaitForChild("Dispatcher") as RemoteEvent;
            (
                this.remote.OnClientEvent as RBXScriptSignal<
                    (id: string, ...a: unknown[]) => void
                >
            ).Connect((id, ...a) => {
                const cb = this.cMap.get(id);
                if (cb) cb(...a);
            });
        }
    }

    static sendToServer(id: string, ...a: unknown[]) {
        this.remote.FireServer(id, ...a);
    }
    static send(id: string, ...a: unknown[]) {
        this.sendToServer(id, ...a);
    }
    static sendToClient(p: Player, id: string, ...a: unknown[]) {
        this.remote.FireClient(p, id, ...a);
    }
    static onServerEvent<T extends unknown[]>(
        id: string,
        cb: (p: Player, ...a: T) => void,
    ) {
        this.sMap.set(id, cb as SCallback);
    }
    static listen<T extends unknown[]>(
        id: string,
        cb: (p: Player, ...a: T) => void,
    ) {
        this.onServerEvent(id, cb);
    }
    static onClientEvent<T extends unknown[]>(
        id: string,
        cb: (...a: T) => void,
    ) {
        this.cMap.set(id, cb as CCallback);
    }
}
