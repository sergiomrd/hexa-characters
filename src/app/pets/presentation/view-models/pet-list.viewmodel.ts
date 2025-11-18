import { Pet } from "../../domain/entity/pet/pet.entity";

export interface ListViewModel {
  pets: Pet[];
  loading: boolean;
  loadingMore: boolean;
  maxPetsPerPage: number;
  pagination: { page: number; size: number };
  sort: { by: string } | null;
  error: string | null;
}