import { HexaCharacterBase } from "../hexa-character/hexa-character.interface";
import { HexaCharacterKind } from "../../enums/hexa-character-kind.enum";

export interface DogBase extends HexaCharacterBase {
  kind: HexaCharacterKind.DOG;
}
