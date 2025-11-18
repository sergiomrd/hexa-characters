export interface CharacterDto {
  id: number;
  name: string;
  class: "warrior" | "mage" | "ranger";
  strength: number;
  intelligence: number;
  agility: number;
  photo_url: string;
  description: string;
  mana_points?: number;
}

