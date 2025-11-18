export type PetKind = "dog" | "cat";

export interface PetBase {
  id: number;
  name: string;
  kind: PetKind;
  weight: number;
  height: number;
  length: number;
  photoUrl: string;
  description: string;
  health: number;
  numberOfLives?: number;
}
