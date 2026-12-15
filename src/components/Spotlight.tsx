import { useState } from "react";

import { getRandomArtPiece } from "../getRandomArtPiece";
import type { ArtPiece } from "../types";
import FavoriteButton from "./FavoriteButton";

type SpotlightProps = {
  pieces: ArtPiece[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
};

export default function Spotlight({
  pieces,
  isFavorite,
  onToggleFavorite,
}: SpotlightProps) {
  // picked once on mount, so it does not change when the component re-renders
  const [piece] = useState(() => getRandomArtPiece(pieces));

  if (!piece) return null;

  return (
    <section
      className={isFavorite(piece.slug) ? "spotlight favorite" : "spotlight"}
    >
      <img src={piece.imageSource} alt={piece.name} />
      <p>{piece.artist}</p>
      <FavoriteButton
        isFavorite={isFavorite(piece.slug)}
        onToggle={() => onToggleFavorite(piece.slug)}
        pieceName={piece.name}
      />
    </section>
  );
}
