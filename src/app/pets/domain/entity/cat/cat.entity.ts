import { PetKind } from "../../enums/pet-kind.enum";
import { PetKindType } from "../../types/pet-kind.type";
import { Pet } from "../pet/pet.entity";
import { CatBase } from "./cat.interface";

export class Cat extends Pet {
  private readonly _numberOfLives: number;

  constructor(init: CatBase) {
    super(init);
    this._numberOfLives = init.numberOfLives;
  }

  get numberOfLives(): number {
    return this._numberOfLives;
  }

  kind(): PetKindType {
    return PetKind.CAT;
  }

  static isCat(pet: Pet): pet is Cat {
    return pet instanceof Cat;
  }
}
