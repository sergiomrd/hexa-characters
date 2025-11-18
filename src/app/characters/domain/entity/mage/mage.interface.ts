import { CharacterKind } from "../../enums/character-kind.enum";
import { CharacterBase } from "../character/character.interface";

export interface MageBase extends CharacterBase {
  class: CharacterKind.MAGE;
  manaPoints: number;
}

