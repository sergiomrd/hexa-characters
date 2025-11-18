import { CharacterKind } from "../../enums/character-kind.enum";
import { CharacterKindType } from "../../types/character-kind.type";
import { Character } from "../character/character.entity";
import { MageBase } from "./mage.interface";

export class Mage extends Character {
  private readonly _manaPoints: number;

  constructor(init: MageBase) {
    super(init);
    this._manaPoints = init.manaPoints;
  }

  get manaPoints(): number {
    return this._manaPoints;
  }

  kind(): CharacterKindType {
    return CharacterKind.MAGE;
  }

  static isMage(character: Character): character is Mage {
    return character instanceof Mage;
  }
}

