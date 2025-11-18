import { PetDto } from "../../dto/pet.dto";

export const createMockPetDto = (overrides?: Partial<PetDto>): PetDto => {
  return {
    id: 1,
    name: "Test Pet",
    kind: "dog",
    weight: 10,
    height: 5,
    length: 8,
    photo_url: "https://example.com/photo.jpg",
    description: "Test description",
    ...overrides,
  };
};

export const createMockPetDto2 = (overrides?: Partial<PetDto>): PetDto => {
  return {
    id: 2,
    name: "Another Pet",
    kind: "cat",
    weight: 15,
    height: 6,
    length: 9,
    photo_url: "https://example.com/photo2.jpg",
    description: "Another test description",
    number_of_lives: 9,
    ...overrides,
  };
};

export const mockPetDto: PetDto = createMockPetDto();
export const mockPetDto2: PetDto = createMockPetDto2();

