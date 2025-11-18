import { Observable } from "rxjs";
import { Character } from "../entity/character/character.entity";
import { PageResult } from "../value-objects/page-result.vo";
import { Pagination } from "../value-objects/pagination.vo";
import { Sort } from "../value-objects/sort.vo";

export interface CharactersRepositoryPort {
  getCharacterById(id: number): Observable<Character>;
  listCharacters(pagination: Pagination, sort: Sort | null): Observable<PageResult<Character>>;
}

