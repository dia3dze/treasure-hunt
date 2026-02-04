import { BaseBomb } from "./BaseBomb";

export class KegBomb extends BaseBomb {
    protected digArea = 35;
    protected explosionDelay = 4;
    protected reuseDelay = 8;
    protected toughness = 3;
}
