import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { HexaCharacter } from "../../domain/entity/hexa-character/hexa-character.entity";
import { HexaCharacterFactory } from "../../domain/factories/hexa-character.factory";
import { HexaCharactersRepositoryPort } from "../../domain/ports/hexa-characters-repository.port";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";
import { HexaCharacterDto } from "../dto/hexa-character.dto";
import { HexaCharacterMapper } from "../mappers/hexa-character.mapper";

@Injectable()
export class HexaCharacterHttpAdapter implements HexaCharactersRepositoryPort {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = "https://my-json-server.typicode.com/Feverup/fever_pets_data";

  listHexaCharacters(pagination: Pagination, sort: Sort | null): Observable<PageResult<HexaCharacter>> {
    const sortParam = sort ? sort.by : null;
    return this.http
      .get<HexaCharacterDto[]>(`${this.baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=${sortParam}`)
      .pipe(
        map((hexaCharacters) => {
          const domainHexaCharacters = hexaCharacters.map((hexaCharacter) => HexaCharacterFactory.create(HexaCharacterMapper.toDomain(hexaCharacter)));
          return new PageResult(domainHexaCharacters, hexaCharacters.length);
        })
      );
  }

  getHexaCharacterById(id: number): Observable<HexaCharacter> {
    return this.http
      .get<HexaCharacterDto>(`${this.baseUrl}/pets/${id}`)
      .pipe(map((hexaCharacter) => HexaCharacterFactory.create(HexaCharacterMapper.toDomain(hexaCharacter))));
  }
}
