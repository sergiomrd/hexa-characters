import { InjectionToken } from "@angular/core";
import { PetsRepositoryPort } from "../../domain/ports/pets-repository.port";

export const PETS_REPOSITORY = new InjectionToken<PetsRepositoryPort>("PETS_REPOSITORY");
