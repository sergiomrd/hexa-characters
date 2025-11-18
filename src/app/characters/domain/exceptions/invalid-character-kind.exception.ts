export class InvalidCharacterKindException extends Error {
  constructor(public readonly kind: string) {
    super(`Invalid character kind: ${kind}`);
    this.name = "InvalidCharacterKindException";
    Object.setPrototypeOf(this, InvalidCharacterKindException.prototype);
  }
}

