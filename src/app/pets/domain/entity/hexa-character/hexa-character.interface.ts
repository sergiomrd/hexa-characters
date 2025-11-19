export type HexaCharacterKind = "dog" | "cat";

export interface HexaCharacterBase {
  id: number;
  name: string;
  kind: HexaCharacterKind;
  weight: number;
  height: number;
  length: number;
  photoUrl: string;
  description: string;
  health: number;
  numberOfLives?: number;
}
