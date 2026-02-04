import { BaseBomb } from "./BaseBomb";

export class DemolitionCharge extends BaseBomb {
    protected digArea = 45;
    protected explosionDelay = 5;
    protected reuseDelay = 10;
    protected toughness = 5;
}
