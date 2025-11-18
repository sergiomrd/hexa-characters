/**
 * Domain exception thrown when a pet is not found
 */
export class PetNotFoundException extends Error {
  constructor(public readonly petId: number) {
    super(`Pet with id ${petId} not found`);
    this.name = "PetNotFoundException";
    Object.setPrototypeOf(this, PetNotFoundException.prototype);
  }
}

