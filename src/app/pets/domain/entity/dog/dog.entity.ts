import { PetKind } from "../../enums/pet-kind.enum";
import { PetKindType } from "../../types/pet-kind.type";
import { Pet } from "../pet/pet.entity";
import { DogBase } from "./dog.interface";

export class Dog extends Pet {
  constructor(init: DogBase) {
    super(init);
  }

  kind(): PetKindType {
    return PetKind.DOG;
  }

  static isDog(pet: Pet): pet is Dog {
    return pet instanceof Dog;
  }
}
