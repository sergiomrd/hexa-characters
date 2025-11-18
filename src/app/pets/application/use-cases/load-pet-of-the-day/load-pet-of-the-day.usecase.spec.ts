import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import { LoadPetOfTheDayUseCase } from "./load-pet-of-the-day.usecase";
import { PETS_REPOSITORY } from "../../tokens/pet.token";
import { PetsRepositoryPort } from "../../../domain/ports/pets-repository.port";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { createMockPetsRepository } from "../../../domain/testing/mocks/pets-repository.mock";
import { createMockPet, mockPet } from "../../../domain/testing/mocks/pet.mock";

describe("LoadPetOfTheDayUseCase", () => {
  let useCase: LoadPetOfTheDayUseCase;
  let mockRepository: jasmine.SpyObj<PetsRepositoryPort>;

  beforeEach(() => {
    mockRepository = createMockPetsRepository();

    TestBed.configureTestingModule({
      providers: [
        LoadPetOfTheDayUseCase,
        {
          provide: PETS_REPOSITORY,
          useValue: mockRepository,
        },
      ],
    });

    useCase = TestBed.inject(LoadPetOfTheDayUseCase);
  });

  it("should be created", () => {
    expect(useCase).toBeTruthy();
  });

  it("should call repository getPetById with an id based on the day of the year", (done) => {
    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute().subscribe({
      next: () => {
        expect(mockRepository.getPetById).toHaveBeenCalled();
        const calledId = mockRepository.getPetById.calls.mostRecent().args[0];

        expect(calledId).toBeGreaterThanOrEqual(1);
        expect(calledId).toBeLessThanOrEqual(30);
        done();
      },
      error: done.fail,
    });
  });

  it("should return the pet from the repository", (done) => {
    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute().subscribe({
      next: (result: Pet) => {
        expect(result).toEqual(mockPet);
        done();
      },
      error: done.fail,
    });
  });

  it("should return the first emission from the repository observable", (done) => {
    const mockPet2 = createMockPet({ id: 2 });
    const multipleEmissions = of(mockPet, mockPet2);
    mockRepository.getPetById.and.returnValue(multipleEmissions);

    let emissionCount = 0;
    useCase.execute().subscribe({
      next: (result: Pet) => {
        emissionCount++;
        expect(result).toEqual(mockPet);
        expect(emissionCount).toBe(1);
        done();
      },
      error: done.fail,
    });
  });

  it("should calculate id correctly for January 1st (day 1)", (done) => {
    jasmine.clock().install();
    const january1 = new Date(2024, 0, 1);
    jasmine.clock().mockDate(january1);

    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute().subscribe({
      next: () => {
        const calledId = mockRepository.getPetById.calls.mostRecent().args[0];

        expect(calledId).toBe(2);
        jasmine.clock().uninstall();
        done();
      },
      error: (err: Error) => {
        jasmine.clock().uninstall();
        done.fail(err);
      },
    });
  });

  it("should calculate id correctly for day 30 of the year", (done) => {
    jasmine.clock().install();
    const day30 = new Date(2024, 0, 30);
    jasmine.clock().mockDate(day30);

    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute().subscribe({
      next: () => {
        const calledId = mockRepository.getPetById.calls.mostRecent().args[0];

        expect(calledId).toBe(1);
        jasmine.clock().uninstall();
        done();
      },
      error: (err: Error) => {
        jasmine.clock().uninstall();
        done.fail(err);
      },
    });
  });

  it("should calculate id correctly for day 31 of the year", (done) => {
    jasmine.clock().install();
    const day31 = new Date(2024, 0, 31);
    jasmine.clock().mockDate(day31);

    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute().subscribe({
      next: () => {
        const calledId = mockRepository.getPetById.calls.mostRecent().args[0];

        expect(calledId).toBe(2);
        jasmine.clock().uninstall();
        done();
      },
      error: (err: Error) => {
        jasmine.clock().uninstall();
        done.fail(err);
      },
    });
  });

  it("should calculate id correctly for day 60 of the year", (done) => {
    jasmine.clock().install();

    const day60 = new Date(2024, 1, 29);
    jasmine.clock().mockDate(day60);

    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute().subscribe({
      next: () => {
        const calledId = mockRepository.getPetById.calls.mostRecent().args[0];

        expect(calledId).toBe(1);
        jasmine.clock().uninstall();
        done();
      },
      error: (err: Error) => {
        jasmine.clock().uninstall();
        done.fail(err);
      },
    });
  });

  it("should propagate errors from the repository", (done) => {
    const error = new Error("Pet not found");
    mockRepository.getPetById.and.returnValue(throwError(() => error));

    useCase.execute().subscribe({
      next: () => done.fail("Should have thrown an error"),
      error: (err: Error) => {
        expect(err).toBe(error);
        expect(mockRepository.getPetById).toHaveBeenCalled();
        done();
      },
    });
  });

  it("should call repository only once per execution", (done) => {
    mockRepository.getPetById.and.returnValue(of(mockPet));

    useCase.execute().subscribe({
      next: () => {
        expect(mockRepository.getPetById).toHaveBeenCalledTimes(1);
        done();
      },
      error: done.fail,
    });
  });

  it("should always return an id between 1 and 30", (done) => {
    const testDates = [
      new Date(2024, 0, 1),  
      new Date(2024, 5, 15), 
      new Date(2024, 11, 31),
    ];

    let completedTests = 0;
    const totalTests = testDates.length;

    testDates.forEach((testDate) => {
      jasmine.clock().install();
      jasmine.clock().mockDate(testDate);
      mockRepository.getPetById.and.returnValue(of(mockPet));

      useCase.execute().subscribe({
        next: () => {
          const calledId = mockRepository.getPetById.calls.mostRecent().args[0];
          expect(calledId).toBeGreaterThanOrEqual(1);
          expect(calledId).toBeLessThanOrEqual(30);
          jasmine.clock().uninstall();
          completedTests++;
          if (completedTests === totalTests) {
            done();
          }
        },
        error: (err) => {
          jasmine.clock().uninstall();
          done.fail(err);
        },
      });
    });
  });
});

