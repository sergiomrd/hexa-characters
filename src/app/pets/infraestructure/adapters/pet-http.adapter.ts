import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { Pet } from "../../domain/entity/pet/pet.entity";
import { PetFactory } from "../../domain/factories/pet.factory";
import { PetsRepositoryPort } from "../../domain/ports/pets-repository.port";
import { PageResult } from "../../domain/value-objects/page-result.vo";
import { Pagination } from "../../domain/value-objects/pagination.vo";
import { Sort } from "../../domain/value-objects/sort.vo";
import { PetDto } from "../dto/pet.dto";
import { PetMapper } from "../mappers/pet.mapper";

@Injectable()
export class PetHttpAdapter implements PetsRepositoryPort {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = "https://my-json-server.typicode.com/Feverup/fever_pets_data";

  listPets(pagination: Pagination, sort: Sort | null): Observable<PageResult<Pet>> {
    const sortParam = sort ? sort.by : null;
    return this.http
      .get<PetDto[]>(`${this.baseUrl}/pets?_page=${pagination.page}&_per_page=${pagination.size}&_sort=${sortParam}`)
      .pipe(
        map((pets) => {
          const domainPets = pets.map((pet) => PetFactory.create(PetMapper.toDomain(pet)));
          return new PageResult(domainPets, pets.length);
        })
      );
  }

  getPetById(id: number): Observable<Pet> {
    return this.http
      .get<PetDto>(`${this.baseUrl}/pets/${id}`)
      .pipe(map((pet) => PetFactory.create(PetMapper.toDomain(pet))));
  }
}
