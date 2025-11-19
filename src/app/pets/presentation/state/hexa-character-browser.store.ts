import { computed, inject, Injectable, signal } from "@angular/core";
import { catchError, finalize, first, of } from "rxjs";
import { HexaCharacterBrowserService } from "../../application/services/hexa-character-browser.service";
import { HexaCharacter } from "../../domain/entity/hexa-character/hexa-character.entity";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";
import { ListViewModel } from "../view-models/hexa-character-list.viewmodel";

/**
 * Store for managing UI state of hexa character browser
 * Delegates business logic to HexaCharacterBrowserService
 */
@Injectable()
export class HexaCharacterBrowserStore {
  private readonly hexaCharacterBrowserService = inject(HexaCharacterBrowserService);

  private readonly _hexaCharacters = signal<HexaCharacter[]>([]);
  private readonly _renderedHexaCharacters = signal<HexaCharacter[]>([]);
  private readonly _loadingList = signal<boolean>(false);
  private readonly _loadingMore = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  private readonly maxHexaCharactersPerPage = 10;

  private readonly _pagination = signal<Pagination>(
    new Pagination(1, this.maxHexaCharactersPerPage)
  );
  private readonly _sort = signal<Sort | null>(null);

  constructor() {
    const filterState = this.hexaCharacterBrowserService.loadFilterState();
    this._pagination.set(filterState.pagination);
    this._sort.set(filterState.sort);
  }

  readonly vmList = computed(
    () =>
      ({
        hexaCharacters: this._renderedHexaCharacters(),
        loading: this._loadingList(),
        loadingMore: this._loadingMore(),
        maxHexaCharactersPerPage: this.maxHexaCharactersPerPage,
        pagination: this._pagination().toPlain(),
        sort: this._sort()?.toPlain() ?? null,
        error: this._error(),
      }) as ListViewModel
  );

  listHexaCharacters(append = false): void {
    if (append) {
      this._loadingMore.set(true);
    } else {
      this._loadingList.set(true);
    }
    this._error.set(null);

    this.hexaCharacterBrowserService
      .loadHexaCharacters(this._pagination(), this._sort())
      .pipe(
        catchError((error: Error) => {
          this._error.set(error.message);
          return of(new PageResult<HexaCharacter>([], 0));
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
        next: (pageResult: PageResult<HexaCharacter>) => {
          if (append) {
            this._hexaCharacters.update((hexaCharacters) => [...hexaCharacters, ...pageResult.items]);
          } else {
            this._hexaCharacters.set(pageResult.items);
          }
          this._renderedHexaCharacters.set(this._hexaCharacters());
        },
        error: (error) => {
          this._error.set(error.message);
        },
      });
  }

  loadHexaCharacterOfTheDay(): void {
    this.hexaCharacterBrowserService.loadHexaCharacterOfTheDay().pipe(first()).subscribe({
      next: (hexaCharacter) => {
        this._renderedHexaCharacters.set([hexaCharacter]);
      },
    });
  }

  setPagination(pagination: Pagination): void {
    this._pagination.set(pagination);
    this.listHexaCharacters();
  }

  setSort(sort: Sort | null): void {
    this._sort.set(sort);
    this._pagination.set(new Pagination(1, this.maxHexaCharactersPerPage));
    this.listHexaCharacters();
  }

  loadMoreHexaCharacters(): void {
    const nextPagination = this._pagination().next();
    this._pagination.set(nextPagination);
    this.listHexaCharacters(true);
  }
}
