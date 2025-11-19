/**
 * Domain exception thrown when a hexa character is not found
 */
export class HexaCharacterNotFoundException extends Error {
  constructor(public readonly hexaCharacterId: number) {
    super(`Hexa character with id ${hexaCharacterId} not found`);
    this.name = "HexaCharacterNotFoundException";
    Object.setPrototypeOf(this, HexaCharacterNotFoundException.prototype);
  }
}

