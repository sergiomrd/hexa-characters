import { HexaCharacter } from "../../domain/entity/hexa-character/hexa-character.entity";

export interface DetailViewModel {
    hexaCharacter: HexaCharacter | null;
    loading: boolean;
    error: string | null;
}