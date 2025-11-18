import { PetBase } from "../pet/pet.interface";
import { PetKind } from "../../enums/pet-kind.enum";

export interface DogBase extends PetBase {
  kind: PetKind.DOG;
}
