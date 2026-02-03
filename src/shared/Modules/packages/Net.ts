import { ReplicatedStorage, RunService } from "@rbxts/services";

type SCallback = (p: Player, ...a: unknown[]) => void;
type CCallback = (...a: unknown[]) => void;
type LCallback = (...a: unknown[]) => void;

export class Net {
    private static remote: RemoteEvent;
    private static sMap = new Map<string, SCallback>();
    private static cMap = new Map<string, CCallback>();
    private static lEventMap = new Map<string, BindableEvent>();
    private static lFuncMap = new Map<string, BindableFunction>();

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

    private static getLocalEvent(id: string): BindableEvent {
        let b = this.lEventMap.get(id);
        if (!b) {
            b = new Instance("BindableEvent");
            this.lEventMap.set(id, b);
        }
        return b;
    }

    private static getLocalFunc(id: string): BindableFunction {
        let b = this.lFuncMap.get(id);
        if (!b) {
            b = new Instance("BindableFunction");
            this.lFuncMap.set(id, b);
        }
        return b;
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

    static sendLocal(id: string, ...a: unknown[]) {
        this.getLocalEvent(id).Fire(...a);
    }
    static onLocalEvent<T extends unknown[]>(
        id: string,
        cb: (...a: T) => void,
    ) {
        return this.getLocalEvent(id).Event.Connect(cb as LCallback);
    }

    static invokeLocal(id: string, ...a: unknown[]) {
        return this.getLocalFunc(id).Invoke(...a);
    }
    static handleLocal(id: string, cb: (...a: unknown[]) => unknown) {
        this.getLocalFunc(id).OnInvoke = cb as (...args: any[]) => any;
    }
}
