import { HexaCharacterKind } from "../../enums/hexa-character-kind.enum";
import { HexaCharacterKindType } from "../../types/hexa-character-kind.type";
import { HexaCharacter } from "../hexa-character/hexa-character.entity";
import { DogBase } from "./dog.interface";

export class Dog extends HexaCharacter {
  constructor(init: DogBase) {
    super(init);
  }

  kind(): HexaCharacterKindType {
    return HexaCharacterKind.DOG;
  }

  static isDog(hexaCharacter: HexaCharacter): hexaCharacter is Dog {
    return hexaCharacter instanceof Dog;
  }
}
