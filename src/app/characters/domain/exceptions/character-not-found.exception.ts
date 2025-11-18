export class CharacterNotFoundException extends Error {
  constructor(public readonly characterId: number) {
    super(`Character with id ${characterId} not found`);
    this.name = "CharacterNotFoundException";
    Object.setPrototypeOf(this, CharacterNotFoundException.prototype);
  }
}

