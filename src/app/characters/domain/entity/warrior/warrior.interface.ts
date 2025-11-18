import { CharacterKind } from "../../enums/character-kind.enum";
import { CharacterBase } from "../character/character.interface";

export interface WarriorBase extends CharacterBase {
  class: CharacterKind.WARRIOR;
}

