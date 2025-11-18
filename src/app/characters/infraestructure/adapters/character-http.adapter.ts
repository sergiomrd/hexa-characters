import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { forkJoin, map, Observable } from "rxjs";
import { Character } from "../../domain/entity/character/character.entity";
import { CharacterFactory } from "../../domain/factories/character.factory";
import { CharactersRepositoryPort } from "../../domain/ports/characters-repository.port";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";
import { CharacterDto } from "../dto/character.dto";
import { CharacterMapper } from "../mappers/character.mapper";

@Injectable()
export class CharacterHttpAdapter implements CharactersRepositoryPort {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = "http://localhost:3000";

  listCharacters(pagination: Pagination, sort: Sort | null): Observable<PageResult<Character>> {
    const start = (pagination.page - 1) * pagination.size;
    
    let params = new HttpParams()
      .set('_start', start.toString())
      .set('_limit', pagination.size.toString());
    
    if (sort) {
      params = params.set('_sort', sort.by);
    }

    // Get paginated data
    const dataRequest = this.http.get<CharacterDto[]>(`${this.baseUrl}/characters`, { params });
    // Get total count (request all to count)
    const countRequest = this.http.get<CharacterDto[]>(`${this.baseUrl}/characters`);

    return forkJoin({
      data: dataRequest,
      all: countRequest
    }).pipe(
      map(({ data, all }) => {
        const characters = Array.isArray(data) ? data : [];
        const total = Array.isArray(all) ? all.length : 0;
        const domainCharacters = characters.map((character) => CharacterFactory.create(CharacterMapper.toDomain(character)));
        return new PageResult(domainCharacters, total);
      })
    );
  }

  getCharacterById(id: number): Observable<Character> {
    return this.http
      .get<CharacterDto>(`${this.baseUrl}/characters/${id}`)
      .pipe(map((character) => CharacterFactory.create(CharacterMapper.toDomain(character))));
  }
}

