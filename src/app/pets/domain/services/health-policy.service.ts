import { Pet } from "../entity/pet/pet.entity";
import { PetHealth } from "../enums/pet-health.enum";

export interface HealthPolicyService {
  evaluate(pet: Pet): PetHealth;
}
