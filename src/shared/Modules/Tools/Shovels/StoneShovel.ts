import { BaseShovel } from "./BaseShovel";

export class StoneShovel extends BaseShovel {
    protected digArea: number = 5;
    protected activeDistance: number = 9;
    protected toughness: number = 2;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
