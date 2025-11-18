import { Character } from "../entity/character/character.entity";
import { CharacterHealth } from "../enums/character-health.enum";

export interface HealthPolicyService {
  evaluate(character: Character): CharacterHealth;
}

