import { BaseShovel } from "./BaseShovel";

export class WoodShovel extends BaseShovel {
    protected digArea: number = 4;
    protected activeDistance: number = 8;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
