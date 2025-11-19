import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import { LoadAllHexaCharactersUseCase } from "./load-all-hexa-characters.usecase";
import { HEXA_CHARACTERS_REPOSITORY } from "../../tokens/hexa-character.token";
import { HexaCharactersRepositoryPort } from "../../../domain/ports/hexa-characters-repository.port";
import { PageResult } from "../../../domain/value-objects/page-result.vo";
import { HexaCharacterSortStats } from "../../../shared/application/interfaces/hexa-character-sort.interface";
import { createMockHexaCharactersRepository } from "../../../domain/testing/mocks/hexa-characters-repository.mock";
import { mockHexaCharacter } from "../../../domain/testing/mocks/hexa-character.mock";
import { mockPagination, mockPageResult, createMockSort, createMockPagination } from "../../testing/mocks/pagination.mock";

describe("LoadAllHexaCharactersUseCase", () => {
  let useCase: LoadAllHexaCharactersUseCase;
  let mockRepository: jasmine.SpyObj<HexaCharactersRepositoryPort>;

  beforeEach(() => {
    mockRepository = createMockHexaCharactersRepository();

    TestBed.configureTestingModule({
      providers: [
        LoadAllHexaCharactersUseCase,
        {
          provide: HEXA_CHARACTERS_REPOSITORY,
          useValue: mockRepository,
        },
      ],
    });

    useCase = TestBed.inject(LoadAllHexaCharactersUseCase);
  });

  it("should be created", () => {
    expect(useCase).toBeTruthy();
  });

  it("should call repository listHexaCharacters with pagination and sort", (done) => {
    const mockSort = createMockSort();

    mockRepository.listHexaCharacters.and.returnValue(of(mockPageResult));

    useCase.execute(mockPagination, mockSort).subscribe({
      next: (result: PageResult<typeof mockHexaCharacter>) => {
        expect(mockRepository.listHexaCharacters).toHaveBeenCalledWith(mockPagination, mockSort);
        expect(result).toEqual(mockPageResult);
        done();
      },
      error: done.fail,
    });
  });

  it("should call repository listHexaCharacters with pagination and null sort", (done) => {
    mockRepository.listHexaCharacters.and.returnValue(of(mockPageResult));

    useCase.execute(mockPagination, null).subscribe({
      next: (result: PageResult<typeof mockHexaCharacter>) => {
        expect(mockRepository.listHexaCharacters).toHaveBeenCalledWith(mockPagination, null);
        expect(result).toEqual(mockPageResult);
        done();
      },
      error: done.fail,
    });
  });

  it("should return the first emission from the repository observable", (done) => {
    const multipleEmissions = of(mockPageResult, new PageResult([], 0));
    mockRepository.listHexaCharacters.and.returnValue(multipleEmissions);

    let emissionCount = 0;
    useCase.execute(mockPagination, null).subscribe({
      next: (result: PageResult<typeof mockHexaCharacter>) => {
        emissionCount++;
        expect(result).toEqual(mockPageResult);
        expect(emissionCount).toBe(1);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle different pagination parameters", (done) => {
    const differentPagination = createMockPagination({ page: 2, size: 20 });

    mockRepository.listHexaCharacters.and.returnValue(of(mockPageResult));

    useCase.execute(differentPagination, null).subscribe({
      next: (result: PageResult<typeof mockHexaCharacter>) => {
        expect(mockRepository.listHexaCharacters).toHaveBeenCalledWith(differentPagination, null);
        expect(result).toEqual(mockPageResult);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle different sort options", (done) => {
    const sortByWeight = createMockSort({ by: HexaCharacterSortStats.WEIGHT });

    mockRepository.listHexaCharacters.and.returnValue(of(mockPageResult));

    useCase.execute(mockPagination, sortByWeight).subscribe({
      next: (result: PageResult<typeof mockHexaCharacter>) => {
        expect(mockRepository.listHexaCharacters).toHaveBeenCalledWith(mockPagination, sortByWeight);
        expect(result).toEqual(mockPageResult);
        done();
      },
      error: done.fail,
    });
  });

  it("should propagate errors from the repository", (done) => {
    const error = new Error("Repository error");
    mockRepository.listHexaCharacters.and.returnValue(throwError(() => error));

    useCase.execute(mockPagination, null).subscribe({
      next: () => done.fail("Should have thrown an error"),
      error: (err: Error) => {
        expect(err).toBe(error);
        done();
      },
    });
  });
});

