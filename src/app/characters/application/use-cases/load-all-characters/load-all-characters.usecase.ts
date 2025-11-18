import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { Character } from "../../../domain/entity/character/character.entity";
import { PageResult } from "../../../domain/value-objects/page-result.vo";
import { Pagination } from "../../../domain/value-objects/pagination.vo";
import { Sort } from "../../../domain/value-objects/sort.vo";
import { CHARACTERS_REPOSITORY } from "../../tokens/character.token";

@Injectable()
export class LoadAllCharactersUseCase {
  private readonly charactersRepository = inject(CHARACTERS_REPOSITORY);

  execute(pagination: Pagination, sort: Sort | null): Observable<PageResult<Character>> {
    return this.charactersRepository.listCharacters(pagination, sort).pipe(first());
  }
}

