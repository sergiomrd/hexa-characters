import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { LoadAllCharactersUseCase } from "../use-cases/load-all-characters/load-all-characters.usecase";
import { LoadCharacterOfTheDayUseCase } from "../use-cases/load-character-of-the-day/load-character-of-the-day.usecase";
import { STORAGE_PORT } from "../tokens/storage.token";
import { Character } from "../../domain/entity/character/character.entity";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";

@Injectable()
export class CharacterBrowserService {
  private readonly loadAllCharactersUseCase = inject(LoadAllCharactersUseCase);
  private readonly loadCharacterOfTheDayUseCase = inject(LoadCharacterOfTheDayUseCase);
  private readonly storage = inject(STORAGE_PORT);

  private readonly STORAGE_KEY_PAGINATION = "pagination";
  private readonly STORAGE_KEY_SORT = "sort";

  loadCharacters(pagination: Pagination, sort: Sort | null): Observable<PageResult<Character>> {
    this.persistFilterState(pagination, sort);
    return this.loadAllCharactersUseCase.execute(pagination, sort);
  }

  loadCharacterOfTheDay(): Observable<Character> {
    return this.loadCharacterOfTheDayUseCase.execute();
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

