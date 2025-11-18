import { Injectable, inject, signal, computed } from "@angular/core";
import { LoadCharacterByIdUseCase } from "../../application/use-cases/load-character-by-id/load-character-by-id.usecase";
import { Character } from "../../domain/entity/character/character.entity";
import { finalize, of } from "rxjs";
import { catchError } from "rxjs";
import { DetailViewModel } from "../view-models/character-detail.viewmodel";

@Injectable()
export class CharacterDetailStore {
  private readonly loadCharacterByIdUseCase = inject(LoadCharacterByIdUseCase);

  private readonly _character = signal<Character | null>(null);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  readonly vmDetail = computed(() => ({
    character: this._character(),
    loading: this._loading(),
    error: this._error(),
  }) as DetailViewModel);

  loadCharacterById(id: number): void {
    this._loading.set(true);
    this._error.set(null);
    this.loadCharacterByIdUseCase
      .execute(id)
      .pipe(
        catchError((error: Error) => {
          this._error.set(error.message);
          return of(null);
        }),
        finalize(() => this._loading.set(false))
      )
      .subscribe({
        next: (character) => {
          this._character.set(character);
        },
        error: (error) => {
          this._error.set(error.message);
        },
      });
  }
}

