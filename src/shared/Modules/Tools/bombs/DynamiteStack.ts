import { BaseBomb } from "./BaseBomb";

export class DynamiteStack extends BaseBomb {
    protected digArea = 25;
    protected explosionDelay = 3;
    protected reuseDelay = 5;
    protected toughness = 2;
}
