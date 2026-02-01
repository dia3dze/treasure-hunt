import { BaseShovel } from "./BaseShovel";

export class AdemantiteShovel extends BaseShovel {
    protected digArea: number = 10;
    protected activeDistance: number = 14;
    protected toughness: number = 7;

    constructor(toolInstance: Tool) {
        super(toolInstance);
    }
}
