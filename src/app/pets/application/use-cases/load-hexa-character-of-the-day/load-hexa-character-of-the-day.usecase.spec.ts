import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import { LoadHexaCharacterOfTheDayUseCase } from "./load-hexa-character-of-the-day.usecase";
import { HEXA_CHARACTERS_REPOSITORY } from "../../tokens/hexa-character.token";
import { HexaCharactersRepositoryPort } from "../../../domain/ports/hexa-characters-repository.port";
import { HexaCharacter } from "../../../domain/entity/hexa-character/hexa-character.entity";
import { createMockHexaCharactersRepository } from "../../../domain/testing/mocks/hexa-characters-repository.mock";
import { createMockHexaCharacter, mockHexaCharacter } from "../../../domain/testing/mocks/hexa-character.mock";

describe("LoadHexaCharacterOfTheDayUseCase", () => {
  let useCase: LoadHexaCharacterOfTheDayUseCase;
  let mockRepository: jasmine.SpyObj<HexaCharactersRepositoryPort>;

  beforeEach(() => {
    mockRepository = createMockHexaCharactersRepository();

    TestBed.configureTestingModule({
      providers: [
        LoadHexaCharacterOfTheDayUseCase,
        {
          provide: HEXA_CHARACTERS_REPOSITORY,
          useValue: mockRepository,
        },
      ],
    });

    useCase = TestBed.inject(LoadHexaCharacterOfTheDayUseCase);
  });

  it("should be created", () => {
    expect(useCase).toBeTruthy();
  });

  it("should call repository getHexaCharacterById with an id based on the day of the year", (done) => {
    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute().subscribe({
      next: () => {
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalled();
        const calledId = mockRepository.getHexaCharacterById.calls.mostRecent().args[0];

        expect(calledId).toBeGreaterThanOrEqual(1);
        expect(calledId).toBeLessThanOrEqual(30);
        done();
      },
      error: done.fail,
    });
  });

  it("should return the hexa character from the repository", (done) => {
    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute().subscribe({
      next: (result: HexaCharacter) => {
        expect(result).toEqual(mockHexaCharacter);
        done();
      },
      error: done.fail,
    });
  });

  it("should return the first emission from the repository observable", (done) => {
    const mockHexaCharacter2 = createMockHexaCharacter({ id: 2 });
    const multipleEmissions = of(mockHexaCharacter, mockHexaCharacter2);
    mockRepository.getHexaCharacterById.and.returnValue(multipleEmissions);

    let emissionCount = 0;
    useCase.execute().subscribe({
      next: (result: HexaCharacter) => {
        emissionCount++;
        expect(result).toEqual(mockHexaCharacter);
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

    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute().subscribe({
      next: () => {
        const calledId = mockRepository.getHexaCharacterById.calls.mostRecent().args[0];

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

    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute().subscribe({
      next: () => {
        const calledId = mockRepository.getHexaCharacterById.calls.mostRecent().args[0];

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

    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute().subscribe({
      next: () => {
        const calledId = mockRepository.getHexaCharacterById.calls.mostRecent().args[0];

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

    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute().subscribe({
      next: () => {
        const calledId = mockRepository.getHexaCharacterById.calls.mostRecent().args[0];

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
    const error = new Error("Hexa character not found");
    mockRepository.getHexaCharacterById.and.returnValue(throwError(() => error));

    useCase.execute().subscribe({
      next: () => done.fail("Should have thrown an error"),
      error: (err: Error) => {
        expect(err).toBe(error);
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalled();
        done();
      },
    });
  });

  it("should call repository only once per execution", (done) => {
    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute().subscribe({
      next: () => {
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalledTimes(1);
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
      mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

      useCase.execute().subscribe({
        next: () => {
          const calledId = mockRepository.getHexaCharacterById.calls.mostRecent().args[0];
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

