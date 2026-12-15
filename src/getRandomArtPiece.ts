import type { ArtPiece } from "./types";

export function getRandomArtPiece(pieces: ArtPiece[]): ArtPiece | undefined {
  return pieces[Math.floor(Math.random() * pieces.length)];
}
