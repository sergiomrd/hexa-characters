import { Pet } from "../../entity/pet/pet.entity";
import { PetKindType } from "../../types/pet-kind.type";

export const createMockPet = (overrides?: Partial<Pet>): Pet => {
  return {
    id: 1,
    name: "Test Pet",
    weight: 10,
    height: 5,
    length: 8,
    photoUrl: "https://example.com/photo.jpg",
    description: "Test description",
    health: 0.25,
    kind: () => "dog" as PetKindType,
    ...overrides,
  } as Pet;
};

export const createMockPet2 = (overrides?: Partial<Pet>): Pet => {
  return {
    id: 2,
    name: "Another Pet",
    weight: 15,
    height: 6,
    length: 9,
    photoUrl: "https://example.com/photo2.jpg",
    description: "Another test description",
    health: 0.28,
    kind: () => "cat" as PetKindType,
    ...overrides,
  } as Pet;
};

export const mockPet: Pet = createMockPet();
export const mockPet2: Pet = createMockPet2();

