import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { PETS_REPOSITORY } from "../../tokens/pet.token";

@Injectable()
export class LoadPetOfTheDayUseCase {
  private readonly petsRepository = inject(PETS_REPOSITORY);

  execute(): Observable<Pet> {
    const id = this.getIdByDate();
    return this.petsRepository.getPetById(id).pipe(first());
  }

  private getIdByDate(): number {
    const date = new Date();

    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    

    return (dayOfYear % 30) + 1;
  }
}
