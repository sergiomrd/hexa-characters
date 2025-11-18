import { CharacterKind } from "../../enums/character-kind.enum";
import { CharacterKindType } from "../../types/character-kind.type";
import { Character } from "../character/character.entity";
import { RangerBase } from "./ranger.interface";

export class Ranger extends Character {
  private readonly _manaPoints: number;

  constructor(init: RangerBase) {
    super(init);
    this._manaPoints = init.manaPoints ?? 0;
  }

  get manaPoints(): number {
    return this._manaPoints;
  }

  kind(): CharacterKindType {
    return CharacterKind.RANGER;
  }

  static isRanger(character: Character): character is Ranger {
    return character instanceof Ranger;
  }
}

