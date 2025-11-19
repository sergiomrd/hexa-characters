import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";
import { HEXA_CHARACTERS_REPOSITORY } from "../../tokens/hexa-character.token";
import { HexaCharactersRepositoryPort } from "../../../domain/ports/hexa-characters-repository.port";
import { HexaCharacter } from "../../../domain/entity/hexa-character/hexa-character.entity";
import { createMockHexaCharactersRepository } from "../../../domain/testing/mocks/hexa-characters-repository.mock";
import { mockHexaCharacter, mockHexaCharacter2, createMockHexaCharacter } from "../../../domain/testing/mocks/hexa-character.mock";
import { LoadHexaCharacterByIdUseCase } from "./load-hexa-character-by-id.usecase";

describe("LoadHexaCharacterByIdUseCase", () => {
  let useCase: LoadHexaCharacterByIdUseCase;
  let mockRepository: jasmine.SpyObj<HexaCharactersRepositoryPort>;

  beforeEach(() => {
    mockRepository = createMockHexaCharactersRepository();

    TestBed.configureTestingModule({
      providers: [
        LoadHexaCharacterByIdUseCase,
        {
          provide: HEXA_CHARACTERS_REPOSITORY,
          useValue: mockRepository,
        },
      ],
    });

    useCase = TestBed.inject(LoadHexaCharacterByIdUseCase);
  });

  it("should be created", () => {
    expect(useCase).toBeTruthy();
  });

  it("should call repository getHexaCharacterById with the correct id", (done) => {
    const hexaCharacterId = 1;
    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute(hexaCharacterId).subscribe({
      next: (result: HexaCharacter) => {
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalledWith(hexaCharacterId);
        expect(result).toEqual(mockHexaCharacter);
        done();
      },
      error: done.fail,
    });
  });

  it("should return the hexa character from the repository", (done) => {
    const hexaCharacterId = 1;
    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute(hexaCharacterId).subscribe({
      next: (result: HexaCharacter) => {
        expect(result).toEqual(mockHexaCharacter);
        expect(result.id).toBe(hexaCharacterId);
        expect(result.name).toBe("Test Hexa Character");
        done();
      },
      error: done.fail,
    });
  });

  it("should return the first emission from the repository observable", (done) => {
    const hexaCharacterId = 1;
    const multipleEmissions = of(mockHexaCharacter, mockHexaCharacter2);
    mockRepository.getHexaCharacterById.and.returnValue(multipleEmissions);

    let emissionCount = 0;
    useCase.execute(hexaCharacterId).subscribe({
      next: (result: HexaCharacter) => {
        emissionCount++;
        expect(result).toEqual(mockHexaCharacter);
        expect(emissionCount).toBe(1);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle different hexa character ids", (done) => {
    const hexaCharacterId = 2;
    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter2));

    useCase.execute(hexaCharacterId).subscribe({
      next: (result: HexaCharacter) => {
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalledWith(hexaCharacterId);
        expect(result).toEqual(mockHexaCharacter2);
        expect(result.id).toBe(hexaCharacterId);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle zero as id", (done) => {
    const hexaCharacterId = 0;
    const hexaCharacterWithZeroId = createMockHexaCharacter({ id: 0 });
    mockRepository.getHexaCharacterById.and.returnValue(of(hexaCharacterWithZeroId));

    useCase.execute(hexaCharacterId).subscribe({
      next: (result: HexaCharacter) => {
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalledWith(hexaCharacterId);
        expect(result.id).toBe(0);
        done();
      },
      error: done.fail,
    });
  });

  it("should handle negative ids", (done) => {
    const hexaCharacterId = -1;
    const hexaCharacterWithNegativeId = createMockHexaCharacter({ id: -1 });
    mockRepository.getHexaCharacterById.and.returnValue(of(hexaCharacterWithNegativeId));

    useCase.execute(hexaCharacterId).subscribe({
      next: (result: HexaCharacter) => {
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalledWith(hexaCharacterId);
        expect(result.id).toBe(-1);
        done();
      },
      error: done.fail,
    });
  });

  it("should propagate errors from the repository", (done) => {
    const hexaCharacterId = 1;
    const error = new Error("Hexa character not found");
    mockRepository.getHexaCharacterById.and.returnValue(throwError(() => error));

    useCase.execute(hexaCharacterId).subscribe({
      next: () => done.fail("Should have thrown an error"),
      error: (err: Error) => {
        expect(err).toBe(error);
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalledWith(hexaCharacterId);
        done();
      },
    });
  });

  it("should call repository only once per execution", (done) => {
    const hexaCharacterId = 1;
    mockRepository.getHexaCharacterById.and.returnValue(of(mockHexaCharacter));

    useCase.execute(hexaCharacterId).subscribe({
      next: () => {
        expect(mockRepository.getHexaCharacterById).toHaveBeenCalledTimes(1);
        done();
      },
      error: done.fail,
    });
  });
});

