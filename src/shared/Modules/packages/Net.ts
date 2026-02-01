const ReplicatedStorage = game.GetService("ReplicatedStorage");

export class Net {
    private static folder =
        ReplicatedStorage.FindFirstChild("Net") ||
        new Instance("Folder", ReplicatedStorage);
    static {
        this.folder.Name = "Net";
    }

    private static get<T extends RemoteEvent | RemoteFunction>(
        name: string,
        className: "RemoteEvent" | "RemoteFunction",
    ): T {
        const existing = this.folder.FindFirstChild(name);
        if (existing) return existing as T;

        const remote = new Instance(className);
        remote.Name = name;
        remote.Parent = this.folder;
        return remote as T;
    }

    static sendToServer(name: string, ...args: unknown[]): void {
        this.get<RemoteEvent>(name, "RemoteEvent").FireServer(...args);
    }

    static sendToClient(
        player: Player,
        name: string,
        ...args: unknown[]
    ): void {
        this.get<RemoteEvent>(name, "RemoteEvent").FireClient(player, ...args);
    }

    static onServerEvent(
        name: string,
        callback: (player: Player, ...args: any[]) => void,
    ): RBXScriptConnection {
        return this.get<RemoteEvent>(name, "RemoteEvent").OnServerEvent.Connect(
            callback,
        );
    }

    static onClientEvent(
        name: string,
        callback: (...args: any[]) => void,
    ): RBXScriptConnection {
        return this.get<RemoteEvent>(name, "RemoteEvent").OnClientEvent.Connect(
            callback,
        );
    }

    static handleInvoke(
        name: string,
        callback: (player: Player, ...args: any[]) => unknown,
    ): void {
        this.get<RemoteFunction>(name, "RemoteFunction").OnServerInvoke =
            callback;
    }

    static async requestFromServer(
        name: string,
        ...args: unknown[]
    ): Promise<unknown> {
        return this.get<RemoteFunction>(name, "RemoteFunction").InvokeServer(
            ...args,
        );
    }
}
