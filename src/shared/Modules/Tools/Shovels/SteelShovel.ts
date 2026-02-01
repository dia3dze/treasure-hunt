import { BaseShovel } from "./BaseShovel";

export class SteelShovel extends BaseShovel {
    protected digArea: number = 7;
    protected activeDistance: number = 11;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
