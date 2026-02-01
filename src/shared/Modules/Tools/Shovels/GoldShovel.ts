import { BaseShovel } from "./BaseShovel";

export class GoldShovel extends BaseShovel {
    protected digArea: number = 8;
    protected activeDistance: number = 12;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
