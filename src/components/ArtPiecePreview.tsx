import type { CSSProperties } from "react";
import { Link, useLocation } from "react-router";

import type { ArtPiece } from "../types";
import FavoriteButton from "./FavoriteButton";

type ArtPiecePreviewProps = {
  piece: ArtPiece;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export default function ArtPiecePreview({
  piece,
  isFavorite,
  onToggleFavorite,
}: ArtPiecePreviewProps) {
  const { pathname } = useLocation();
  const [glowStart, glowEnd = glowStart] = piece.colors;
  const glow = glowStart
    ? ({
        "--glow-start": glowStart,
        "--glow-end": glowEnd,
      } as CSSProperties)
    : undefined;

  return (
    <figure className="art-piece">
      <div className="painting" style={glow}>
        <img src={piece.imageSource} alt={piece.name} />
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
          pieceName={piece.name}
        />
      </div>
      <figcaption>
        <h2>
          <Link
            className="art-piece-link"
            to={`/art-pieces/${piece.slug}`}
            state={{ from: pathname }}
          >
            {piece.name}
          </Link>
        </h2>
        <p>{piece.artist}</p>
      </figcaption>
    </figure>
  );
}
