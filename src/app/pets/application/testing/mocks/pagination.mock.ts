import { PageResult } from "../../../domain/value-objects/page-result.vo";
import { Pagination } from "../../../domain/value-objects/pagination.vo";
import { Sort } from "../../../domain/value-objects/sort.vo";
import { HexaCharacterSortStats } from "../../../shared/application/interfaces/hexa-character-sort.interface";
import { HexaCharacter } from "../../../domain/entity/hexa-character/hexa-character.entity";
import { mockHexaCharacter } from "../../../domain/testing/mocks/hexa-character.mock";

export const createMockPagination = (overrides?: Partial<Pagination>): Pagination => {
  return new Pagination(
    overrides?.page ?? 1,
    overrides?.size ?? 10
  );
};

export const createMockSort = (overrides?: Partial<Sort>): Sort => {
  return new Sort(overrides?.by ?? HexaCharacterSortStats.NAME);
};

export const createMockPageResult = <T = HexaCharacter>(
  items: T[] = [mockHexaCharacter as T],
  total: number = items.length
): PageResult<T> => {
  return new PageResult(items, total);
};

export const mockPagination: Pagination = createMockPagination();
export const mockPageResult: PageResult<HexaCharacter> = createMockPageResult();

