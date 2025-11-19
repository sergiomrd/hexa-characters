import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { HexaCharacter } from "../../../domain/entity/hexa-character/hexa-character.entity";
import { HEXA_CHARACTERS_REPOSITORY } from "../../tokens/hexa-character.token";

@Injectable()
export class LoadHexaCharacterOfTheDayUseCase {
  private readonly hexaCharactersRepository = inject(HEXA_CHARACTERS_REPOSITORY);

  execute(): Observable<HexaCharacter> {
    const id = this.getIdByDate();
    return this.hexaCharactersRepository.getHexaCharacterById(id).pipe(first());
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
