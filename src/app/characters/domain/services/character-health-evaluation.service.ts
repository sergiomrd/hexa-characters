import { Injectable, inject } from "@angular/core";
import { Character } from "../entity/character/character.entity";
import { CharacterHealth } from "../enums/character-health.enum";
import { CharacterHealthPoliciesFactory } from "../factories/character-health-policies.factory";

@Injectable()
export class CharacterHealthEvaluationService {
  private readonly healthPoliciesFactory = inject(CharacterHealthPoliciesFactory);

  evaluate(character: Character): CharacterHealth {
    const policy = this.healthPoliciesFactory.create(character.kind());
    return policy.evaluate(character);
  }
}

