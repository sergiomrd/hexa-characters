import { PetsRepositoryPort } from "../../ports/pets-repository.port";

export const createMockPetsRepository = (): jasmine.SpyObj<PetsRepositoryPort> => {
  return jasmine.createSpyObj<PetsRepositoryPort>("PetsRepositoryPort", [
    "getPetById",
    "listPets",
  ]);
};

