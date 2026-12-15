import { Link } from "react-router";

import type { ArtPiece } from "../types";

type ArtPiecePreviewProps = {
  piece: ArtPiece;
};

export default function ArtPiecePreview({ piece }: ArtPiecePreviewProps) {
  return (
    <figure className="art-piece">
      <Link to={`/art-pieces/${piece.slug}`}>
        <img src={piece.imageSource} alt={piece.name} />
        <h2>{piece.name}</h2>
      </Link>
      <p>{piece.artist}</p>
    </figure>
  );
}
