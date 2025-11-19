import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { LoadAllHexaCharactersUseCase } from "../use-cases/load-all-hexa-characters/load-all-hexa-characters.usecase";
import { LoadHexaCharacterOfTheDayUseCase } from "../use-cases/load-hexa-character-of-the-day/load-hexa-character-of-the-day.usecase";
import { STORAGE_PORT } from "../tokens/storage.token";
import { HexaCharacter } from "../../domain/entity/hexa-character/hexa-character.entity";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";

/**
 * Application service for orchestrating hexa character browser operations
 * Coordinates use cases and manages persistence of filter state
 */
@Injectable()
export class HexaCharacterBrowserService {
  private readonly loadAllHexaCharactersUseCase = inject(LoadAllHexaCharactersUseCase);
  private readonly loadHexaCharacterOfTheDayUseCase = inject(LoadHexaCharacterOfTheDayUseCase);
  private readonly storage = inject(STORAGE_PORT);

  private readonly STORAGE_KEY_PAGINATION = "pagination";
  private readonly STORAGE_KEY_SORT = "sort";

  loadHexaCharacters(pagination: Pagination, sort: Sort | null): Observable<PageResult<HexaCharacter>> {
    this.persistFilterState(pagination, sort);
    return this.loadAllHexaCharactersUseCase.execute(pagination, sort);
  }

  loadHexaCharacterOfTheDay(): Observable<HexaCharacter> {
    return this.loadHexaCharacterOfTheDayUseCase.execute();
  }

  persistFilterState(pagination: Pagination, sort: Sort | null): void {
    this.storage.save(this.STORAGE_KEY_PAGINATION, pagination.toPlain());
    if (sort) {
      this.storage.save(this.STORAGE_KEY_SORT, sort.toPlain());
    } else {
      this.storage.remove(this.STORAGE_KEY_SORT);
    }
  }

  loadFilterState(): { pagination: Pagination; sort: Sort | null } {
    const paginationPlain = this.storage.load<{ page: number; size: number }>(this.STORAGE_KEY_PAGINATION);
    const sortPlain = this.storage.load<{ by: string }>(this.STORAGE_KEY_SORT);

    const pagination = paginationPlain
      ? Pagination.fromPlain(paginationPlain)
      : new Pagination(1, 10);

    const sort = sortPlain ? Sort.fromPlain(sortPlain) : null;

    return { pagination, sort };
  }
}

