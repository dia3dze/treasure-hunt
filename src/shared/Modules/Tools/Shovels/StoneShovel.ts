import { BaseShovel } from "./BaseShovel";

export class StoneShovel extends BaseShovel {
    protected digArea: number = 5;
    protected activeDistance: number = 9;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
