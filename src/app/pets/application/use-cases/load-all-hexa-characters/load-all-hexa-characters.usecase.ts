import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { HexaCharacter } from "../../../domain/entity/hexa-character/hexa-character.entity";
import { PageResult } from "../../../domain/value-objects/page-result.vo";
import { Pagination } from "../../../domain/value-objects/pagination.vo";
import { Sort } from "../../../domain/value-objects/sort.vo";
import { HEXA_CHARACTERS_REPOSITORY } from "../../tokens/hexa-character.token";

@Injectable()
export class LoadAllHexaCharactersUseCase {
  private readonly hexaCharactersRepository = inject(HEXA_CHARACTERS_REPOSITORY);

  execute(pagination: Pagination, sort: Sort | null): Observable<PageResult<HexaCharacter>> {
    return this.hexaCharactersRepository.listHexaCharacters(pagination, sort).pipe(first());
  }
}
