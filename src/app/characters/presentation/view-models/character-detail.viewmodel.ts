import { Character } from "../../domain/entity/character/character.entity";

export interface DetailViewModel {
  character: Character | null;
  loading: boolean;
  error: string | null;
}

