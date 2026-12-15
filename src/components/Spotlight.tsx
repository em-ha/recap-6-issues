import { useState } from "react";

import { getRandomArtPiece } from "../getRandomArtPiece";
import type { ArtPiece } from "../types";

type SpotlightProps = {
  pieces: ArtPiece[];
};

export default function Spotlight({ pieces }: SpotlightProps) {
  // picked once on mount, so it does not change when the component re-renders
  const [piece] = useState(() => getRandomArtPiece(pieces));

  if (!piece) return null;

  return (
    <section className="spotlight">
      <img src={piece.imageSource} alt={piece.name} />
      <p>{piece.artist}</p>
    </section>
  );
}
