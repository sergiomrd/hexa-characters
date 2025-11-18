import { computed, inject, Injectable, signal } from "@angular/core";
import { catchError, finalize, first, of } from "rxjs";
import { CharacterBrowserService } from "../../application/services/character-browser.service";
import { Character } from "../../domain/entity/character/character.entity";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";
import { ListViewModel } from "../view-models/character-list.viewmodel";

@Injectable()
export class CharacterBrowserStore {
  private readonly characterBrowserService = inject(CharacterBrowserService);

  private readonly _characters = signal<Character[]>([]);
  private readonly _renderedCharacters = signal<Character[]>([]);
  private readonly _loadingList = signal<boolean>(false);
  private readonly _loadingMore = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  private readonly maxCharactersPerPage = 10;

  private readonly _pagination = signal<Pagination>(
    new Pagination(1, this.maxCharactersPerPage)
  );
  private readonly _sort = signal<Sort | null>(null);

  constructor() {
    const filterState = this.characterBrowserService.loadFilterState();
    this._pagination.set(filterState.pagination);
    this._sort.set(filterState.sort);
  }

  readonly vmList = computed(
    () =>
      ({
        characters: this._renderedCharacters(),
        loading: this._loadingList(),
        loadingMore: this._loadingMore(),
        maxCharactersPerPage: this.maxCharactersPerPage,
        pagination: this._pagination().toPlain(),
        sort: this._sort()?.toPlain() ?? null,
        error: this._error(),
      }) as ListViewModel
  );

  listCharacters(append = false): void {
    if (append) {
      this._loadingMore.set(true);
    } else {
      this._loadingList.set(true);
      this._characters.set([]);
      this._renderedCharacters.set([]);
    }
    this._error.set(null);

    this.characterBrowserService
      .loadCharacters(this._pagination(), this._sort())
      .pipe(
        catchError((error: Error) => {
          this._error.set(error.message);
          return of(new PageResult<Character>([], 0));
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
        next: (pageResult: PageResult<Character>) => {
          if (append) {
            this._characters.update((characters) => {
              const existingIds = new Set(characters.map(c => c.id));
              const newCharacters = pageResult.items.filter(c => !existingIds.has(c.id));
              return [...characters, ...newCharacters];
            });
          } else {
            this._characters.set(pageResult.items);
          }
          this._renderedCharacters.set(this._characters());
        },
        error: (error) => {
          this._error.set(error.message);
        },
      });
  }

  loadCharacterOfTheDay(): void {
    this.characterBrowserService.loadCharacterOfTheDay().pipe(first()).subscribe({
      next: (character) => {
        this._renderedCharacters.set([character]);
      },
    });
  }

  setPagination(pagination: Pagination): void {
    this._pagination.set(pagination);
    this.listCharacters();
  }

  setSort(sort: Sort | null): void {
    this._sort.set(sort);
    this._pagination.set(new Pagination(1, this.maxCharactersPerPage));
    this.listCharacters();
  }

  loadMoreCharacters(): void {
    const nextPagination = this._pagination().next();
    this._pagination.set(nextPagination);
    this.listCharacters(true);
  }
}

