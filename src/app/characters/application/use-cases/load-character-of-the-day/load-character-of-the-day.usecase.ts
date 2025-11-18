import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { Character } from "../../../domain/entity/character/character.entity";
import { CHARACTERS_REPOSITORY } from "../../tokens/character.token";

@Injectable()
export class LoadCharacterOfTheDayUseCase {
  private readonly charactersRepository = inject(CHARACTERS_REPOSITORY);

  execute(): Observable<Character> {
    const id = this.getIdByDate();
    return this.charactersRepository.getCharacterById(id).pipe(first());
  }

  private getIdByDate(): number {
    const date = new Date();
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    return (dayOfYear % 30) + 1;
  }
}

