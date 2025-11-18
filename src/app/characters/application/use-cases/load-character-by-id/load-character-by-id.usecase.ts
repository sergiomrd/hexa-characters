import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { Character } from "../../../domain/entity/character/character.entity";
import { CHARACTERS_REPOSITORY } from "../../tokens/character.token";

@Injectable()
export class LoadCharacterByIdUseCase {
  private readonly charactersRepository = inject(CHARACTERS_REPOSITORY);

  execute(id: number): Observable<Character> {
    return this.charactersRepository.getCharacterById(id).pipe(first());
  }
}

