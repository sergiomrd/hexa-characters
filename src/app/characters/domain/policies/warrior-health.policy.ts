import { Character } from "../entity/character/character.entity";
import { CharacterHealth } from "../enums/character-health.enum";
import { HealthPolicyService } from "../services/health-policy.service";
import { Warrior } from "../entity/warrior/warrior.entity";

export class WarriorHealthPolicy implements HealthPolicyService {
  evaluate(character: Character): CharacterHealth {
    const warrior = character as Warrior;
    if (warrior.health < 60) return CharacterHealth.UNHEALTHY;
    if (warrior.health < 80) return CharacterHealth.VERY_HEALTHY;
    if (warrior.health <= 100) return CharacterHealth.HEALTHY;
    return CharacterHealth.UNHEALTHY;
  }
}

