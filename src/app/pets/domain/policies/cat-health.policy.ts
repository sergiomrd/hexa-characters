import { Cat } from "../entity/cat/cat.entity";
import { Pet } from "../entity/pet/pet.entity";
import { PetHealth } from "../enums/pet-health.enum";
import { HealthPolicyService } from "../services/health-policy.service";

export class CatHealthPolicy implements HealthPolicyService {
  evaluate(pet: Pet): PetHealth {
    const cat = pet as Cat;
    if (cat.numberOfLives === 1) return PetHealth.UNHEALTHY;
    if (cat.health < 2) return PetHealth.UNHEALTHY;
    if (cat.health < 3) return PetHealth.VERY_HEALTHY;
    if (cat.health <= 5) return PetHealth.HEALTHY;
    return PetHealth.UNHEALTHY;
  }
}
