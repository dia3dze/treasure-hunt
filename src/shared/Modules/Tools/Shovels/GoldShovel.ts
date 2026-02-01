import { BaseShovel } from "./BaseShovel";

export class GoldShovel extends BaseShovel {
    protected digArea: number = 8;
    protected activeDistance: number = 12;
    protected toughness: number = 5;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
