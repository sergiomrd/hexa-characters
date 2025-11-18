export type CharacterClass = "warrior" | "mage" | "ranger";

export interface CharacterBase {
  id: number;
  name: string;
  class: CharacterClass;
  strength: number;
  intelligence: number;
  agility: number;
  photoUrl: string;
  description: string;
  health: number;
  manaPoints?: number;
}

