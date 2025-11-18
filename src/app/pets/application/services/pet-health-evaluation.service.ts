import { Injectable, inject } from "@angular/core";
import { Pet } from "../../domain/entity/pet/pet.entity";
import { PetHealth } from "../../domain/enums/pet-health.enum";
import { PetHealthEvaluationService as DomainPetHealthEvaluationService } from "../../domain/services/pet-health-evaluation.service";

/**
 * Application service for evaluating pet health
 * Acts as a facade to the domain service
 */
@Injectable()
export class PetHealthEvaluationService {
  private readonly domainService = inject(DomainPetHealthEvaluationService);

  evaluate(pet: Pet): PetHealth {
    return this.domainService.evaluate(pet);
  }
}

