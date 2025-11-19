import { Injectable, inject, signal, computed } from "@angular/core";
import { LoadHexaCharacterByIdUseCase } from "../../application/use-cases/load-hexa-character-by-id/load-hexa-character-by-id.usecase";
import { HexaCharacter } from "../../domain/entity/hexa-character/hexa-character.entity";
import { finalize, of } from "rxjs";
import { catchError } from "rxjs";
import { DetailViewModel } from "../view-models/hexa-character-detail.viewmodel";

@Injectable()
export class HexaCharacterDetailStore {
  private readonly loadHexaCharacterByIdUseCase = inject(LoadHexaCharacterByIdUseCase);

  private readonly _hexaCharacter = signal<HexaCharacter | null>(null);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  readonly vmDetail = computed(() => ({
    hexaCharacter: this._hexaCharacter(),
    loading: this._loading(),
    error: this._error(),
  }) as DetailViewModel);

  loadHexaCharacterById(id: number): void {
    this._loading.set(true);
    this._error.set(null);
    this.loadHexaCharacterByIdUseCase
      .execute(id)
      .pipe(
        catchError((error: Error) => {
          this._error.set(error.message);
          return of(null);
        }),
        finalize(() => this._loading.set(false))
      )
      .subscribe({
        next: (hexaCharacter) => {
          this._hexaCharacter.set(hexaCharacter);
        },
        error: (error) => {
          this._error.set(error.message);
        },
      });
  }
}
