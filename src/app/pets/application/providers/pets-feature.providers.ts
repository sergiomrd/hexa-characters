import { EnvironmentProviders, Provider } from "@angular/core";
import { PetBrowserService } from "../services/pet-browser.service";
import { PetHealthEvaluationService } from "../services/pet-health-evaluation.service";
import { LoadAllPetsUseCase } from "../use-cases/load-all-pets/load-all-pets.usecase";
import { LoadPetByIdUseCase } from "../use-cases/load-pet-by-id/load-pet-by-id.usecase";
import { LoadPetOfTheDayUseCase } from "../use-cases/load-pet-of-the-day/load-pet-of-the-day.usecase";
import { PETS_REPOSITORY } from "../tokens/pet.token";
import { STORAGE_PORT } from "../tokens/storage.token";
import { PetHealthEvaluationService as DomainPetHealthEvaluationService } from "../../domain/services/pet-health-evaluation.service";
import { PetHealthPoliciesFactory } from "../../domain/factories/pet-health-policies.factory";
import { LocalStorageAdapter } from "../../infraestructure/adapters/local-storage.adapter";
import { PetHttpAdapter } from "../../infraestructure/adapters/pet-http.adapter";
import { PetBrowserStore } from "../../presentation/state/pet-browser.store";
import { PetDetailStore } from "../../presentation/state/pet-detail.store";

/**
 * Provides all dependencies for the pets feature
 * Centralizes dependency injection configuration
 */
export function providePetsFeature(): (Provider | EnvironmentProviders)[] {
  return [
    DomainPetHealthEvaluationService,
    PetHealthPoliciesFactory,
    PetBrowserService,
    PetHealthEvaluationService,
    LoadAllPetsUseCase,
    LoadPetByIdUseCase,
    LoadPetOfTheDayUseCase,
    { provide: PETS_REPOSITORY, useClass: PetHttpAdapter },
    { provide: STORAGE_PORT, useClass: LocalStorageAdapter },
    PetBrowserStore,
    PetDetailStore,
  ];
}

