import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { LoadAllPetsUseCase } from "../use-cases/load-all-pets/load-all-pets.usecase";
import { LoadPetOfTheDayUseCase } from "../use-cases/load-pet-of-the-day/load-pet-of-the-day.usecase";
import { STORAGE_PORT } from "../tokens/storage.token";
import { Pet } from "../../domain/entity/pet/pet.entity";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";

/**
 * Application service for orchestrating pet browser operations
 * Coordinates use cases and manages persistence of filter state
 */
@Injectable()
export class PetBrowserService {
  private readonly loadAllPetsUseCase = inject(LoadAllPetsUseCase);
  private readonly loadPetOfTheDayUseCase = inject(LoadPetOfTheDayUseCase);
  private readonly storage = inject(STORAGE_PORT);

  private readonly STORAGE_KEY_PAGINATION = "pagination";
  private readonly STORAGE_KEY_SORT = "sort";

  loadPets(pagination: Pagination, sort: Sort | null): Observable<PageResult<Pet>> {
    this.persistFilterState(pagination, sort);
    return this.loadAllPetsUseCase.execute(pagination, sort);
  }

  loadPetOfTheDay(): Observable<Pet> {
    return this.loadPetOfTheDayUseCase.execute();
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

