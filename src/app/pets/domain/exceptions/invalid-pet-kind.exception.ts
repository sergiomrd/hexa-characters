/**
 * Domain exception thrown when pet kind is invalid
 */
export class InvalidPetKindException extends Error {
  constructor(public readonly kind: string) {
    super(`Invalid pet kind: ${kind}`);
    this.name = "InvalidPetKindException";
    Object.setPrototypeOf(this, InvalidPetKindException.prototype);
  }
}

