import { BaseBomb } from "./BaseBomb";

export class HandGranade extends BaseBomb {
    protected digArea = 40;
    protected explosionDelay = 1.5;
    protected reuseDelay = 4;
    protected toughness = 3;
}
