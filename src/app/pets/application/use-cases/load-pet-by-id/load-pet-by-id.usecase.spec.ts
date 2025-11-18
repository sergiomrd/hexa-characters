import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import { PETS_REPOSITORY } from "../../tokens/pet.token";
import { PetsRepositoryPort } from "../../../domain/ports/pets-repository.port";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { createMockPetsRepository } from "../../../domain/testing/mocks/pets-repository.mock";
import { mockPet, mockPet2, createMockPet } from "../../../domain/testing/mocks/pet.mock";
import { LoadPetByIdUseCase } from "./load-pet-by-id.usecase";

describe("LoadPetByIdUseCase", () => {
  let useCase: LoadPetByIdUseCase;
  let mockRepository: jasmine.SpyObj<PetsRepositoryPort>;

  beforeEach(() => {
    mockRepository = createMockPetsRepository();

    TestBed.configureTestingModule({
      providers: [
        LoadPetByIdUseCase,
        {
          provide: PETS_REPOSITORY,
          useValue: mockRepository,
        },
      ],
    });

    useCase = TestBed.inject(LoadPetByIdUseCase);
  });

  it("should be created", () => {
    expect(useCase).toBeTruthy();
  });

  it("should call repository getPetById with the correct id", (done) => {
    const petId = 1;
    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute(petId).subscribe({
      next: (result: Pet) => {
        expect(mockRepository.getPetById).toHaveBeenCalledWith(petId);
        expect(result).toEqual(mockPet);
        done();
      },
      error: done.fail,
    });
  });

  it("should return the pet from the repository", (done) => {
    const petId = 1;
    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute(petId).subscribe({
      next: (result: Pet) => {
        expect(result).toEqual(mockPet);
        expect(result.id).toBe(petId);
        expect(result.name).toBe("Test Pet");
        done();
      },
      error: done.fail,
    });
  });

  it("should return the first emission from the repository observable", (done) => {
    const petId = 1;
    const multipleEmissions = of(mockPet, mockPet2);
    mockRepository.getPetById.and.returnValue(multipleEmissions);

    let emissionCount = 0;
    useCase.execute(petId).subscribe({
      next: (result: Pet) => {
        emissionCount++;
        expect(result).toEqual(mockPet);
        expect(emissionCount).toBe(1);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle different pet ids", (done) => {
    const petId = 2;
    mockRepository.getPetById.and.returnValue(of(mockPet2));

    useCase.execute(petId).subscribe({
      next: (result: Pet) => {
        expect(mockRepository.getPetById).toHaveBeenCalledWith(petId);
        expect(result).toEqual(mockPet2);
        expect(result.id).toBe(petId);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle zero as id", (done) => {
    const petId = 0;
    const petWithZeroId = createMockPet({ id: 0 });
    mockRepository.getPetById.and.returnValue(of(petWithZeroId));

    useCase.execute(petId).subscribe({
      next: (result: Pet) => {
        expect(mockRepository.getPetById).toHaveBeenCalledWith(petId);
        expect(result.id).toBe(0);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle negative ids", (done) => {
    const petId = -1;
    const petWithNegativeId = createMockPet({ id: -1 });
    mockRepository.getPetById.and.returnValue(of(petWithNegativeId));

    useCase.execute(petId).subscribe({
      next: (result: Pet) => {
        expect(mockRepository.getPetById).toHaveBeenCalledWith(petId);
        expect(result.id).toBe(-1);
        done();
      },
      error: done.fail,
    });
  });

  it("should propagate errors from the repository", (done) => {
    const petId = 1;
    const error = new Error("Pet not found");
    mockRepository.getPetById.and.returnValue(throwError(() => error));

    useCase.execute(petId).subscribe({
      next: () => done.fail("Should have thrown an error"),
      error: (err: Error) => {
        expect(err).toBe(error);
        expect(mockRepository.getPetById).toHaveBeenCalledWith(petId);
        done();
      },
    });
  });

  it("should call repository only once per execution", (done) => {
    const petId = 1;
    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute(petId).subscribe({
      next: () => {
        expect(mockRepository.getPetById).toHaveBeenCalledTimes(1);
        done();
      },
      error: done.fail,
    });
  });
});

