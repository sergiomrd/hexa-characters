import { CharacterKind } from "../../enums/character-kind.enum";
import { CharacterKindType } from "../../types/character-kind.type";
import { Character } from "../character/character.entity";
import { WarriorBase } from "./warrior.interface";

export class Warrior extends Character {
  constructor(init: WarriorBase) {
    super(init);
  }

  kind(): CharacterKindType {
    return CharacterKind.WARRIOR;
  }

  static isWarrior(character: Character): character is Warrior {
    return character instanceof Warrior;
  }
}

