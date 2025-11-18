import { Injectable, inject } from "@angular/core";
import { Pet } from "../entity/pet/pet.entity";
import { PetHealth } from "../enums/pet-health.enum";
import { PetHealthPoliciesFactory } from "../factories/pet-health-policies.factory";

/**
 * Domain service for evaluating pet health
 * Encapsulates the logic of selecting and applying the appropriate health policy
 */
@Injectable()
export class PetHealthEvaluationService {
  private readonly healthPoliciesFactory = inject(PetHealthPoliciesFactory);

  evaluate(pet: Pet): PetHealth {
    const policy = this.healthPoliciesFactory.create(pet.kind());
    return policy.evaluate(pet);
  }
}

