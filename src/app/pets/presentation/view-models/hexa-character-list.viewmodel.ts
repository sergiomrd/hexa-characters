import { HexaCharacter } from "../../domain/entity/hexa-character/hexa-character.entity";

export interface ListViewModel {
  hexaCharacters: HexaCharacter[];
  loading: boolean;
  loadingMore: boolean;
  maxHexaCharactersPerPage: number;
  pagination: { page: number; size: number };
  sort: { by: string } | null;
  error: string | null;
}