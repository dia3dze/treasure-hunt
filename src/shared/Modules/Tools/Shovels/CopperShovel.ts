import { BaseShovel } from "./BaseShovel";

export class CopperShovel extends BaseShovel {
    protected digArea: number = 6;
    protected activeDistance: number = 10;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
