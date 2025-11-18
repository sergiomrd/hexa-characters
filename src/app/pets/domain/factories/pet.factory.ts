import { Cat } from "../entity/cat/cat.entity";
import { Dog } from "../entity/dog/dog.entity";
import { Pet } from "../entity/pet/pet.entity";
import { PetBase } from "../entity/pet/pet.interface";
import { PetKind } from "../enums/pet-kind.enum";
import { InvalidPetKindException } from "../exceptions/invalid-pet-kind.exception";

export class PetFactory {
  static create(pet: PetBase): Pet {
    switch (pet.kind) {
      case PetKind.DOG:
        return new Dog({
          ...pet,
          kind: PetKind.DOG,
        });
      case PetKind.CAT:
        return new Cat({
          ...pet,
          kind: PetKind.CAT,
          numberOfLives: pet.numberOfLives ?? 9
        });
      default:
        throw new InvalidPetKindException(pet.kind);
    }
  }
}
