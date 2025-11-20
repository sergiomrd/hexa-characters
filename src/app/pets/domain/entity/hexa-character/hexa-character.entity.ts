import { HexaCharacterKindType } from "../../types/hexa-character-kind.type";
import { HexaCharacterBase } from "./hexa-character.interface";

export abstract class HexaCharacter {
  private readonly _id: number;
  private readonly _name: string;
  private readonly _weight: number;
  private readonly _height: number;
  private readonly _length: number;
  private readonly _photoUrl: string;
  private readonly _description: string;
  private readonly _health: number;

  constructor(init: HexaCharacterBase) {
    this._id = init.id;
    this._name = init.name;
    this._weight = init.weight;
    this._height = init.height;
    this._length = init.length;
    this._photoUrl = init.photoUrl;
    this._description = init.description;
    this._health = this.calculateHealth();
  }

  get id(): number {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get weight(): number {
    return this._weight;
  }

  get height(): number {
    return this._height;
  }

  get length(): number {
    return this._length;
  }

  get photoUrl(): string {
    return this._photoUrl;
  }

  get description(): string {
    return this._description;
  }

  get health(): number {
    return this._health;
  }

  private calculateHealth(): number {
    return this.weight / (this.height * this.length);
  }

  abstract kind(): HexaCharacterKindType;
}
