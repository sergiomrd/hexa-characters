export class InvalidCharacterDataException extends Error {
  constructor(message: string) {
    super(`Invalid character data: ${message}`);
    this.name = "InvalidCharacterDataException";
    Object.setPrototypeOf(this, InvalidCharacterDataException.prototype);
  }
}

