import { Cat } from "../entity/cat/cat.entity";
import { Dog } from "../entity/dog/dog.entity";
import { HexaCharacter } from "../entity/hexa-character/hexa-character.entity";
import { HexaCharacterBase } from "../entity/hexa-character/hexa-character.interface";
import { HexaCharacterKind } from "../enums/hexa-character-kind.enum";
import { InvalidHexaCharacterKindException } from "../exceptions/invalid-hexa-character-kind.exception";

export class HexaCharacterFactory {
  static create(hexaCharacter: HexaCharacterBase): HexaCharacter {
    switch (hexaCharacter.kind) {
      case HexaCharacterKind.DOG:
        return new Dog({
          ...hexaCharacter,
          kind: HexaCharacterKind.DOG,
        });
      case HexaCharacterKind.CAT:
        return new Cat({
          ...hexaCharacter,
          kind: HexaCharacterKind.CAT,
          numberOfLives: hexaCharacter.numberOfLives ?? 9
        });
      default:
        throw new InvalidHexaCharacterKindException(hexaCharacter.kind);
    }
  }
}
