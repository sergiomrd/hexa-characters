import { Dog } from "../entity/dog/dog.entity";
import { Pet } from "../entity/pet/pet.entity";
import { PetHealth } from "../enums/pet-health.enum";
import { HealthPolicyService } from "../services/health-policy.service";

export class DogHealthPolicy implements HealthPolicyService {
  evaluate(pet: Pet): PetHealth {
    const dog = pet as Dog;
    if (dog.health < 2) return PetHealth.UNHEALTHY;
    if (dog.health < 3) return PetHealth.VERY_HEALTHY;
    if (dog.health <= 5) return PetHealth.HEALTHY;
    return PetHealth.UNHEALTHY;
  }
}
