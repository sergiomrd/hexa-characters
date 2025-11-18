import { InjectionToken } from "@angular/core";
import { CharactersRepositoryPort } from "../../domain/ports/characters-repository.port";

export const CHARACTERS_REPOSITORY = new InjectionToken<CharactersRepositoryPort>("CHARACTERS_REPOSITORY");

