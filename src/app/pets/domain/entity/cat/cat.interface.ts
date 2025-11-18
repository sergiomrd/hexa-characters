import { PetKind } from "../../enums/pet-kind.enum";
import { PetBase } from "../pet/pet.interface";

export interface CatBase extends PetBase {
  kind: PetKind.CAT;
  numberOfLives: number;
}
