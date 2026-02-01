import { BaseBomb } from "./BaseBomb";

export class KegBomb extends BaseBomb {
    protected digArea = 10;
    protected explosionDelay = 2;
    protected reuseDelay = 5;
    protected toughness: number = 3;
}
