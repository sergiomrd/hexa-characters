import { Character } from "../../domain/entity/character/character.entity";

export interface ListViewModel {
  characters: Character[];
  loading: boolean;
  loadingMore: boolean;
  maxCharactersPerPage: number;
  pagination: { page: number; size: number };
  sort: { by: string } | null;
  error: string | null;
}

