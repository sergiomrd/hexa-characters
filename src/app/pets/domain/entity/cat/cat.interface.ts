import { HexaCharacterKind } from "../../enums/hexa-character-kind.enum";
import { HexaCharacterBase } from "../hexa-character/hexa-character.interface";

export interface CatBase extends HexaCharacterBase {
  kind: HexaCharacterKind.CAT;
  numberOfLives: number;
}
