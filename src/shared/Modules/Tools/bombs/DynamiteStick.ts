import { BaseBomb } from "./BaseBomb";

export class DynamiteStick extends BaseBomb {
    protected digArea = 12;
    protected explosionDelay = 2;
    protected reuseDelay = 3;
    protected toughness = 1;
}
