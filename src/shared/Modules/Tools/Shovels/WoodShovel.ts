import { BaseShovel } from "./BaseShovel";

export class WoodShovel extends BaseShovel {
    protected digArea: number = 5;
    protected activeDistance: number = 5;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
