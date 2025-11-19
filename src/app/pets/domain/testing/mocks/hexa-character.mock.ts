import { HexaCharacter } from "../../entity/hexa-character/hexa-character.entity";
import { HexaCharacterKindType } from "../../types/hexa-character-kind.type";
import { HexaCharacterFactory } from "../../factories/hexa-character.factory";
import { HexaCharacterBase } from "../../entity/hexa-character/hexa-character.interface";

export const createMockHexaCharacter = (overrides?: Partial<HexaCharacterBase>): HexaCharacter => {
  const base: HexaCharacterBase = {
    id: 1,
    name: "Test Hexa Character",
    weight: 10,
    height: 5,
    length: 8,
    photoUrl: "https://example.com/photo.jpg",
    description: "Test description",
    health: 0.25,
    kind: "dog",
    ...overrides,
  };
  return HexaCharacterFactory.create(base);
};

export const createMockHexaCharacter2 = (overrides?: Partial<HexaCharacterBase>): HexaCharacter => {
  const base: HexaCharacterBase = {
    id: 2,
    name: "Another Hexa Character",
    weight: 15,
    height: 6,
    length: 9,
    photoUrl: "https://example.com/photo2.jpg",
    description: "Another test description",
    health: 0.28,
    kind: "cat",
    numberOfLives: 9,
    ...overrides,
  };
  return HexaCharacterFactory.create(base);
};

export const mockHexaCharacter: HexaCharacter = createMockHexaCharacter();
export const mockHexaCharacter2: HexaCharacter = createMockHexaCharacter2();

// Legacy exports for backward compatibility in tests
export const createMockPet = createMockHexaCharacter;
export const createMockPet2 = createMockHexaCharacter2;
export const mockPet = mockHexaCharacter;
export const mockPet2 = mockHexaCharacter2;

