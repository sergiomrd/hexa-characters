import { HexaCharactersRepositoryPort } from "../../ports/hexa-characters-repository.port";

export const createMockHexaCharactersRepository = (): jasmine.SpyObj<HexaCharactersRepositoryPort> => {
  return jasmine.createSpyObj<HexaCharactersRepositoryPort>("HexaCharactersRepositoryPort", [
    "getHexaCharacterById",
    "listHexaCharacters",
  ]);
};

