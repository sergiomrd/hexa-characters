import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import { LoadAllPetsUseCase } from "./load-all-pets.usecase";
import { PETS_REPOSITORY } from "../../tokens/pet.token";
import { PetsRepositoryPort } from "../../../domain/ports/pets-repository.port";
import { PageResult } from "../../interfaces/pets-filters.interface";
import { PetSortStats } from "../../../shared/application/interfaces/pet-sort.interface";
import { createMockPetsRepository } from "../../../domain/testing/mocks/pets-repository.mock";
import { mockPet } from "../../../domain/testing/mocks/pet.mock";
import { mockPagination, mockPageResult, createMockSort, createMockPagination } from "../../testing/mocks/pagination.mock";

describe("LoadAllPetsUseCase", () => {
  let useCase: LoadAllPetsUseCase;
  let mockRepository: jasmine.SpyObj<PetsRepositoryPort>;

  beforeEach(() => {
    mockRepository = createMockPetsRepository();

    TestBed.configureTestingModule({
      providers: [
        LoadAllPetsUseCase,
        {
          provide: PETS_REPOSITORY,
          useValue: mockRepository,
        },
      ],
    });

    useCase = TestBed.inject(LoadAllPetsUseCase);
  });

  it("should be created", () => {
    expect(useCase).toBeTruthy();
  });

  it("should call repository listPets with pagination and sort", (done) => {
    const mockSort = createMockSort();

    mockRepository.listPets.and.returnValue(of(mockPageResult));

    useCase.execute(mockPagination, mockSort).subscribe({
      next: (result: PageResult<typeof mockPet>) => {
        expect(mockRepository.listPets).toHaveBeenCalledWith(mockPagination, mockSort);
        expect(result).toEqual(mockPageResult);
        done();
      },
      error: done.fail,
    });
  });

  it("should call repository listPets with pagination and null sort", (done) => {
    mockRepository.listPets.and.returnValue(of(mockPageResult));

    useCase.execute(mockPagination, null).subscribe({
      next: (result: PageResult<typeof mockPet>) => {
        expect(mockRepository.listPets).toHaveBeenCalledWith(mockPagination, null);
        expect(result).toEqual(mockPageResult);
        done();
      },
      error: done.fail,
    });
  });

  it("should return the first emission from the repository observable", (done) => {
    const multipleEmissions = of(mockPageResult, { items: [], total: 0 });
    mockRepository.listPets.and.returnValue(multipleEmissions);

    let emissionCount = 0;
    useCase.execute(mockPagination, null).subscribe({
      next: (result: PageResult<typeof mockPet>) => {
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

    mockRepository.listPets.and.returnValue(of(mockPageResult));

    useCase.execute(differentPagination, null).subscribe({
      next: (result: PageResult<typeof mockPet>) => {
        expect(mockRepository.listPets).toHaveBeenCalledWith(differentPagination, null);
        expect(result).toEqual(mockPageResult);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle different sort options", (done) => {
    const sortByWeight = createMockSort({ by: PetSortStats.WEIGHT });

    mockRepository.listPets.and.returnValue(of(mockPageResult));

    useCase.execute(mockPagination, sortByWeight).subscribe({
      next: (result: PageResult<typeof mockPet>) => {
        expect(mockRepository.listPets).toHaveBeenCalledWith(mockPagination, sortByWeight);
        expect(result).toEqual(mockPageResult);
        done();
      },
      error: done.fail,
    });
  });

  it("should propagate errors from the repository", (done) => {
    const error = new Error("Repository error");
    mockRepository.listPets.and.returnValue(throwError(() => error));

    useCase.execute(mockPagination, null).subscribe({
      next: () => done.fail("Should have thrown an error"),
      error: (err: Error) => {
        expect(err).toBe(error);
        done();
      },
    });
  });
});

