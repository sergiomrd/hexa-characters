import { Character } from "../entity/character/character.entity";
import { CharacterHealth } from "../enums/character-health.enum";
import { HealthPolicyService } from "../services/health-policy.service";
import { Mage } from "../entity/mage/mage.entity";

export class MageHealthPolicy implements HealthPolicyService {
  evaluate(character: Character): CharacterHealth {
    const mage = character as Mage;
    if (mage.manaPoints < 50) return CharacterHealth.UNHEALTHY;
    if (mage.health < 60) return CharacterHealth.UNHEALTHY;
    if (mage.health < 80) return CharacterHealth.VERY_HEALTHY;
    if (mage.health <= 100) return CharacterHealth.HEALTHY;
    return CharacterHealth.UNHEALTHY;
  }
}

