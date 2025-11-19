/**
 * Domain exception thrown when pet data is invalid
 */
export class InvalidPetDataException extends Error {
  constructor(message: string) {
    super(`Invalid pet data: ${message}`);
    this.name = "InvalidPetDataException";
    Object.setPrototypeOf(this, InvalidPetDataException.prototype);
  }
}

