import { HexaCharacterBase } from "../../domain/entity/hexa-character/hexa-character.interface";
import { HexaCharacterDto } from "../dto/hexa-character.dto";

/**
 * Mapper for transforming DTOs to domain entities
 * Only maps primitive data, business logic stays in domain
 */
export class HexaCharacterMapper {
  static toDomain(dto: HexaCharacterDto): HexaCharacterBase {
    return {
      id: dto.id,
      name: dto.name,
      kind: dto.kind,
      weight: dto.weight,
      height: dto.height,
      length: dto.length,
      photoUrl: dto.photo_url,
      description: dto.description,
      health: 0, // Health is calculated in domain entity, this is just a placeholder
      numberOfLives: dto.number_of_lives,
    };
  }
}
