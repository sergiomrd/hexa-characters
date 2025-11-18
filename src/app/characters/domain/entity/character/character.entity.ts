import { CharacterKindType } from "../../types/character-kind.type";
import { CharacterBase } from "./character.interface";

export abstract class Character {
  private readonly _id: number;
  private readonly _name: string;
  private readonly _strength: number;
  private readonly _intelligence: number;
  private readonly _agility: number;
  private readonly _photoUrl: string;
  private readonly _description: string;
  private readonly _health: number;

  constructor(init: CharacterBase) {
    this._id = init.id;
    this._name = init.name;
    this._strength = init.strength;
    this._intelligence = init.intelligence;
    this._agility = init.agility;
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

  get strength(): number {
    return this._strength;
  }

  get intelligence(): number {
    return this._intelligence;
  }

  get agility(): number {
    return this._agility;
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
    return (this.strength + this.intelligence + this.agility) / 3;
  }

  abstract kind(): CharacterKindType;
}

