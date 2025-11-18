import { Character } from "../entity/character/character.entity";
import { CharacterHealth } from "../enums/character-health.enum";
import { HealthPolicyService } from "../services/health-policy.service";
import { Ranger } from "../entity/ranger/ranger.entity";

export class RangerHealthPolicy implements HealthPolicyService {
  evaluate(character: Character): CharacterHealth {
    const ranger = character as Ranger;
    if (ranger.health < 70) return CharacterHealth.UNHEALTHY;
    if (ranger.health < 85) return CharacterHealth.VERY_HEALTHY;
    if (ranger.health <= 100) return CharacterHealth.HEALTHY;
    return CharacterHealth.UNHEALTHY;
  }
}

