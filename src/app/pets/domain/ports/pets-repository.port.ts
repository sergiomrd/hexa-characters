import { Observable } from "rxjs";
import { Pet } from "../entity/pet/pet.entity";
import { PageResult } from "../value-objects/page-result.vo";
import { Pagination } from "../value-objects/pagination.vo";
import { Sort } from "../value-objects/sort.vo";

export interface PetsRepositoryPort {
  getPetById(id: number): Observable<Pet>;
  listPets(pagination: Pagination, sort: Sort | null): Observable<PageResult<Pet>>;
}
