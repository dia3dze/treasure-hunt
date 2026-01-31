const ReplicatedStorage = game.GetService("ReplicatedStorage");

export class Net {
    private static folder =
        ReplicatedStorage.FindFirstChild("Net") ||
        new Instance("Folder", ReplicatedStorage);
    static {
        this.folder.Name = "Net";
    }

    private static getRemote<T extends RemoteEvent | RemoteFunction>(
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

    static send(name: string, ...args: unknown[]): void {
        this.getRemote<RemoteEvent>(name, "RemoteEvent").FireServer(...args);
    }

    static listen(
        name: string,
        callback: (player: Player, ...args: any[]) => void,
    ): RBXScriptConnection {
        return this.getRemote<RemoteEvent>(
            name,
            "RemoteEvent",
        ).OnServerEvent.Connect(callback);
    }

    static async invoke(name: string, ...args: unknown[]): Promise<unknown> {
        return this.getRemote<RemoteFunction>(
            name,
            "RemoteFunction",
        ).InvokeServer(...args);
    }

    static handle(
        name: string,
        callback: (player: Player, ...args: any[]) => unknown,
    ): void {
        this.getRemote<RemoteFunction>(name, "RemoteFunction").OnServerInvoke =
            callback;
    }
}
