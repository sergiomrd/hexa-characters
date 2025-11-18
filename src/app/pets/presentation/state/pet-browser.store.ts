import { computed, inject, Injectable, signal } from "@angular/core";
import { catchError, finalize, first, of } from "rxjs";
import { PetBrowserService } from "../../application/services/pet-browser.service";
import { Pet } from "../../domain/entity/pet/pet.entity";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";
import { ListViewModel } from "../view-models/pet-list.viewmodel";

/**
 * Store for managing UI state of pet browser
 * Delegates business logic to PetBrowserService
 */
@Injectable()
export class PetBrowserStore {
  private readonly petBrowserService = inject(PetBrowserService);

  private readonly _pets = signal<Pet[]>([]);
  private readonly _renderedPets = signal<Pet[]>([]);
  private readonly _loadingList = signal<boolean>(false);
  private readonly _loadingMore = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  private readonly maxPetsPerPage = 10;

  private readonly _pagination = signal<Pagination>(
    new Pagination(1, this.maxPetsPerPage)
  );
  private readonly _sort = signal<Sort | null>(null);

  constructor() {
    const filterState = this.petBrowserService.loadFilterState();
    this._pagination.set(filterState.pagination);
    this._sort.set(filterState.sort);
  }

  readonly vmList = computed(
    () =>
      ({
        pets: this._renderedPets(),
        loading: this._loadingList(),
        loadingMore: this._loadingMore(),
        maxPetsPerPage: this.maxPetsPerPage,
        pagination: this._pagination().toPlain(),
        sort: this._sort()?.toPlain() ?? null,
        error: this._error(),
      }) as ListViewModel
  );

  listPets(append = false): void {
    if (append) {
      this._loadingMore.set(true);
    } else {
      this._loadingList.set(true);
    }
    this._error.set(null);

    this.petBrowserService
      .loadPets(this._pagination(), this._sort())
      .pipe(
        catchError((error: Error) => {
          this._error.set(error.message);
          return of(new PageResult<Pet>([], 0));
        }),
        finalize(() => {
          if (append) {
            this._loadingMore.set(false);
          } else {
            this._loadingList.set(false);
          }
        })
      )
      .subscribe({
        next: (pageResult: PageResult<Pet>) => {
          if (append) {
            this._pets.update((pets) => [...pets, ...pageResult.items]);
          } else {
            this._pets.set(pageResult.items);
          }
          this._renderedPets.set(this._pets());
        },
        error: (error) => {
          this._error.set(error.message);
        },
      });
  }

  loadPetOfTheDay(): void {
    this.petBrowserService.loadPetOfTheDay().pipe(first()).subscribe({
      next: (pet) => {
        this._renderedPets.set([pet]);
      },
    });
  }

  setPagination(pagination: Pagination): void {
    this._pagination.set(pagination);
    this.listPets();
  }

  setSort(sort: Sort | null): void {
    this._sort.set(sort);
    this._pagination.set(new Pagination(1, this.maxPetsPerPage));
    this.listPets();
  }

  loadMorePets(): void {
    const nextPagination = this._pagination().next();
    this._pagination.set(nextPagination);
    this.listPets(true);
  }
}
