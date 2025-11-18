import { Injectable, inject, signal, computed } from "@angular/core";
import { LoadPetByIdUseCase } from "../../application/use-cases/load-pet-by-id/load-pet-by-id.usecase";
import { Pet } from "../../domain/entity/pet/pet.entity";
import { finalize, of } from "rxjs";
import { catchError } from "rxjs";
import { DetailViewModel } from "../view-models/pet-detail.viewmodel";

@Injectable()
export class PetDetailStore {
  private readonly loadPetByIdUseCase = inject(LoadPetByIdUseCase);

  private readonly _pet = signal<Pet | null>(null);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  readonly vmDetail = computed(() => ({
    pet: this._pet(),
    loading: this._loading(),
    error: this._error(),
  }) as DetailViewModel);

  loadPetById(id: number): void {
    this._loading.set(true);
    this._error.set(null);
    this.loadPetByIdUseCase
      .execute(id)
      .pipe(
        catchError((error: Error) => {
          this._error.set(error.message);
          return of(null);
        }),
        finalize(() => this._loading.set(false))
      )
      .subscribe({
        next: (pet) => {
          this._pet.set(pet);
        },
        error: (error) => {
          this._error.set(error.message);
        },
      });
  }
}
