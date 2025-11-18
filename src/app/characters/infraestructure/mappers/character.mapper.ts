import { CharacterBase } from "../../domain/entity/character/character.interface";
import { CharacterDto } from "../dto/character.dto";

export class CharacterMapper {
  static toDomain(dto: CharacterDto): CharacterBase {
    return {
      id: dto.id,
      name: dto.name,
      class: dto.class,
      strength: dto.strength,
      intelligence: dto.intelligence,
      agility: dto.agility,
      photoUrl: dto.photo_url,
      description: dto.description,
      health: 0,
      manaPoints: dto.mana_points,
    };
  }
}

