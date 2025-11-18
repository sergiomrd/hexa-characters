import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { PageResult } from "../../../domain/value-objects/page-result.vo";
import { Pagination } from "../../../domain/value-objects/pagination.vo";
import { Sort } from "../../../domain/value-objects/sort.vo";
import { PETS_REPOSITORY } from "../../tokens/pet.token";

@Injectable()
export class LoadAllPetsUseCase {
  private readonly petsRepository = inject(PETS_REPOSITORY);

  execute(pagination: Pagination, sort: Sort | null): Observable<PageResult<Pet>> {
    return this.petsRepository.listPets(pagination, sort).pipe(first());
  }
}
