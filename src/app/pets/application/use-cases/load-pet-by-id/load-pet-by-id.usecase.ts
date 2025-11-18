import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { PETS_REPOSITORY } from "../../tokens/pet.token";

@Injectable()
export class LoadPetByIdUseCase {
  private readonly petsRepository = inject(PETS_REPOSITORY);

  execute(id: number): Observable<Pet> {
    return this.petsRepository.getPetById(id).pipe(first());
  }
}
