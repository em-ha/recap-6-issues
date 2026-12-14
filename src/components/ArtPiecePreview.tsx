import type { ArtPiece } from "../types";

type ArtPiecePreviewProps = {
  piece: ArtPiece;
};

export default function ArtPiecePreview({ piece }: ArtPiecePreviewProps) {
  return (
    <figure className="art-piece">
      <img src={piece.imageSource} alt={piece.name} />
      <h2>{piece.name}</h2>
      <p>{piece.artist}</p>
    </figure>
  );
}
