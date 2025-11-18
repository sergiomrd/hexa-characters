import { EnvironmentProviders, Provider } from "@angular/core";
import { CharacterBrowserService } from "../services/character-browser.service";
import { CharacterHealthEvaluationService } from "../services/character-health-evaluation.service";
import { LoadAllCharactersUseCase } from "../use-cases/load-all-characters/load-all-characters.usecase";
import { LoadCharacterByIdUseCase } from "../use-cases/load-character-by-id/load-character-by-id.usecase";
import { LoadCharacterOfTheDayUseCase } from "../use-cases/load-character-of-the-day/load-character-of-the-day.usecase";
import { CHARACTERS_REPOSITORY } from "../tokens/character.token";
import { STORAGE_PORT } from "../tokens/storage.token";
import { CharacterHealthEvaluationService as DomainCharacterHealthEvaluationService } from "../../domain/services/character-health-evaluation.service";
import { CharacterHealthPoliciesFactory } from "../../domain/factories/character-health-policies.factory";
import { LocalStorageAdapter } from "../../infraestructure/adapters/local-storage.adapter";
import { CharacterHttpAdapter } from "../../infraestructure/adapters/character-http.adapter";
import { CharacterBrowserStore } from "../../presentation/state/character-browser.store";
import { CharacterDetailStore } from "../../presentation/state/character-detail.store";

export function provideCharactersFeature(): (Provider | EnvironmentProviders)[] {
  return [
    DomainCharacterHealthEvaluationService,
    CharacterHealthPoliciesFactory,
    CharacterBrowserService,
    CharacterHealthEvaluationService,
    LoadAllCharactersUseCase,
    LoadCharacterByIdUseCase,
    LoadCharacterOfTheDayUseCase,
    { provide: CHARACTERS_REPOSITORY, useClass: CharacterHttpAdapter },
    { provide: STORAGE_PORT, useClass: LocalStorageAdapter },
    CharacterBrowserStore,
    CharacterDetailStore,
  ];
}

