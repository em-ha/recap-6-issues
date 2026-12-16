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

  return (
    <figure className="art-piece">
      <Link to={`/art-pieces/${piece.slug}`} state={{ from: pathname }}>
        <img src={piece.imageSource} alt={piece.name} />
        <h2>{piece.name}</h2>
      </Link>
      <p>{piece.artist}</p>
      <FavoriteButton
        isFavorite={isFavorite}
        onToggle={onToggleFavorite}
        pieceName={piece.name}
      />
    </figure>
  );
}
