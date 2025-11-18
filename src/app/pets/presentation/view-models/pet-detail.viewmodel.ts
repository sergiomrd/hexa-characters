import { Pet } from "../../domain/entity/pet/pet.entity";

export interface DetailViewModel {
    pet: Pet | null;
    loading: boolean;
    error: string | null;
}