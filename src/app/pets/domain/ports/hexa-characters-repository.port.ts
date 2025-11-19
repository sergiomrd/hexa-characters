import { Observable } from "rxjs";
import { HexaCharacter } from "../entity/hexa-character/hexa-character.entity";
import { PageResult } from "../value-objects/page-result.vo";
import { Pagination } from "../value-objects/pagination.vo";
import { Sort } from "../value-objects/sort.vo";

export interface HexaCharactersRepositoryPort {
  getHexaCharacterById(id: number): Observable<HexaCharacter>;
  listHexaCharacters(pagination: Pagination, sort: Sort | null): Observable<PageResult<HexaCharacter>>;
}
