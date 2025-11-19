import { inject, Injectable } from "@angular/core";
import { first, Observable } from "rxjs";
import { HexaCharacter } from "../../../domain/entity/hexa-character/hexa-character.entity";
import { HEXA_CHARACTERS_REPOSITORY } from "../../tokens/hexa-character.token";

@Injectable()
export class LoadHexaCharacterByIdUseCase {
  private readonly hexaCharactersRepository = inject(HEXA_CHARACTERS_REPOSITORY);

  execute(id: number): Observable<HexaCharacter> {
    return this.hexaCharactersRepository.getHexaCharacterById(id).pipe(first());
  }
}
