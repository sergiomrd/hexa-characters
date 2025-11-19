import { HexaCharacterKind } from "../../enums/hexa-character-kind.enum";
import { HexaCharacterKindType } from "../../types/hexa-character-kind.type";
import { HexaCharacter } from "../hexa-character/hexa-character.entity";
import { CatBase } from "./cat.interface";

export class Cat extends HexaCharacter {
  private readonly _numberOfLives: number;

  constructor(init: CatBase) {
    super(init);
    this._numberOfLives = init.numberOfLives;
  }

  get numberOfLives(): number {
    return this._numberOfLives;
  }

  kind(): HexaCharacterKindType {
    return HexaCharacterKind.CAT;
  }

  static isCat(hexaCharacter: HexaCharacter): hexaCharacter is Cat {
    return hexaCharacter instanceof Cat;
  }
}
