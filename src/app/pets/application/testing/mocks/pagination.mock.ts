import { PageResult, Pagination, Sort } from "../../interfaces/pets-filters.interface";
import { PetSortStats } from "../../../shared/application/interfaces/pet-sort.interface";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { mockPet } from "../../../domain/testing/mocks/pet.mock";

export const createMockPagination = (overrides?: Partial<Pagination>): Pagination => {
  return {
    page: 1,
    size: 10,
    ...overrides,
  };
};

export const createMockSort = (overrides?: Partial<Sort>): Sort => {
  return {
    by: PetSortStats.NAME,
    ...overrides,
  };
};

export const createMockPageResult = <T = Pet>(
  items: T[] = [mockPet as T],
  total: number = items.length
): PageResult<T> => {
  return {
    items,
    total,
  };
};

export const mockPagination: Pagination = createMockPagination();
export const mockPageResult: PageResult<Pet> = createMockPageResult();

