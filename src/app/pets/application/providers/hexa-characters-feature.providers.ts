import { EnvironmentProviders, Provider } from "@angular/core";
import { HexaCharacterBrowserService } from "../services/hexa-character-browser.service";
import { HexaCharacterHealthEvaluationService } from "../services/hexa-character-health-evaluation.service";
import { LoadAllHexaCharactersUseCase } from "../use-cases/load-all-hexa-characters/load-all-hexa-characters.usecase";
import { LoadHexaCharacterByIdUseCase } from "../use-cases/load-hexa-character-by-id/load-hexa-character-by-id.usecase";
import { LoadHexaCharacterOfTheDayUseCase } from "../use-cases/load-hexa-character-of-the-day/load-hexa-character-of-the-day.usecase";
import { HEXA_CHARACTERS_REPOSITORY } from "../tokens/hexa-character.token";
import { STORAGE_PORT } from "../tokens/storage.token";
import { HexaCharacterHealthEvaluationService as DomainHexaCharacterHealthEvaluationService } from "../../domain/services/hexa-character-health-evaluation.service";
import { HexaCharacterHealthPoliciesFactory } from "../../domain/factories/hexa-character-health-policies.factory";
import { LocalStorageAdapter } from "../../infraestructure/adapters/local-storage.adapter";
import { HexaCharacterHttpAdapter } from "../../infraestructure/adapters/hexa-character-http.adapter";
import { HexaCharacterBrowserStore } from "../../presentation/state/hexa-character-browser.store";
import { HexaCharacterDetailStore } from "../../presentation/state/hexa-character-detail.store";

/**
 * Provides all dependencies for the hexa characters feature
 * Centralizes dependency injection configuration
 */
export function provideHexaCharactersFeature(): (Provider | EnvironmentProviders)[] {
  return [
    DomainHexaCharacterHealthEvaluationService,
    HexaCharacterHealthPoliciesFactory,
    HexaCharacterBrowserService,
    HexaCharacterHealthEvaluationService,
    LoadAllHexaCharactersUseCase,
    LoadHexaCharacterByIdUseCase,
    LoadHexaCharacterOfTheDayUseCase,
    { provide: HEXA_CHARACTERS_REPOSITORY, useClass: HexaCharacterHttpAdapter },
    { provide: STORAGE_PORT, useClass: LocalStorageAdapter },
    HexaCharacterBrowserStore,
    HexaCharacterDetailStore,
  ];
}

