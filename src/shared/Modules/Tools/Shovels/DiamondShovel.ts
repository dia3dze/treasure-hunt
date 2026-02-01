import { BaseShovel } from "./BaseShovel";

export class DiamondShovel extends BaseShovel {
    protected digArea: number = 9;
    protected activeDistance: number = 13;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
