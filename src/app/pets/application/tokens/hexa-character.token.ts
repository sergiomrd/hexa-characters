import { InjectionToken } from "@angular/core";
import { HexaCharactersRepositoryPort } from "../../domain/ports/hexa-characters-repository.port";

export const HEXA_CHARACTERS_REPOSITORY = new InjectionToken<HexaCharactersRepositoryPort>("HEXA_CHARACTERS_REPOSITORY");
