import { CharacterKind } from "../../enums/character-kind.enum";
import { CharacterBase } from "../character/character.interface";

export interface RangerBase extends CharacterBase {
  class: CharacterKind.RANGER;
  manaPoints?: number;
}

