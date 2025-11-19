/**
 * Domain exception thrown when hexa character kind is invalid
 */
export class InvalidHexaCharacterKindException extends Error {
  constructor(public readonly kind: string) {
    super(`Invalid hexa character kind: ${kind}`);
    this.name = "InvalidHexaCharacterKindException";
    Object.setPrototypeOf(this, InvalidHexaCharacterKindException.prototype);
  }
}

