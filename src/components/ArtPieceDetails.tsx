import { Link, useLocation, useParams } from "react-router";

import type { ArtPiece } from "../types";
import FavoriteButton from "./FavoriteButton";

type ArtPieceDetailsProps = {
  pieces: ArtPiece[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
};

export default function ArtPieceDetails({
  pieces,
  isFavorite,
  onToggleFavorite,
}: ArtPieceDetailsProps) {
  const { slug } = useParams();
  const location = useLocation();
  // set by the list that linked here, missing after a direct visit
  const { from = "/art-pieces" } = (location.state ?? {}) as { from?: string };
  const piece = pieces.find((p) => p.slug === slug);

  if (!piece) return <p>Art piece not found</p>;

  return (
    <article className="details">
      <img src={piece.imageSource} alt={piece.name} />
      <FavoriteButton
        isFavorite={isFavorite(piece.slug)}
        onToggle={() => onToggleFavorite(piece.slug)}
        pieceName={piece.name}
      />
      <h2>{piece.name}</h2>
      <p>{piece.artist}</p>
      <p>{piece.year}</p>
      <p>{piece.genre}</p>
      <Link to={from}>Back</Link>
    </article>
  );
}
