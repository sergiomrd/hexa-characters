import { Mage } from "../entity/mage/mage.entity";
import { Ranger } from "../entity/ranger/ranger.entity";
import { Warrior } from "../entity/warrior/warrior.entity";
import { Character } from "../entity/character/character.entity";
import { CharacterBase } from "../entity/character/character.interface";
import { CharacterKind } from "../enums/character-kind.enum";
import { InvalidCharacterKindException } from "../exceptions/invalid-character-kind.exception";

export class CharacterFactory {
  static create(character: CharacterBase): Character {
    switch (character.class) {
      case CharacterKind.WARRIOR:
        return new Warrior({
          ...character,
          class: CharacterKind.WARRIOR,
        });
      case CharacterKind.MAGE:
        return new Mage({
          ...character,
          class: CharacterKind.MAGE,
          manaPoints: character.manaPoints ?? 0
        });
      case CharacterKind.RANGER:
        return new Ranger({
          ...character,
          class: CharacterKind.RANGER,
          manaPoints: character.manaPoints ?? 0
        });
      default:
        throw new InvalidCharacterKindException(character.class);
    }
  }
}

