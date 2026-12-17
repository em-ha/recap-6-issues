import { Link, useLocation, useParams } from "react-router";

import type { ArtPiece, ArtPieceComment } from "../types";
import ColorPalette from "./ColorPalette";
import CommentForm from "./CommentForm";
import Comments from "./Comments";
import FavoriteButton from "./FavoriteButton";

type ArtPieceDetailsProps = {
  pieces: ArtPiece[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
  comments: (slug: string) => ArtPieceComment[];
  onAddComment: (slug: string, text: string) => void;
};

export default function ArtPieceDetails({
  pieces,
  isFavorite,
  onToggleFavorite,
  comments,
  onAddComment,
}: ArtPieceDetailsProps) {
  const { slug } = useParams();
  const location = useLocation();
  // set by the list that linked here, missing after a direct visit
  const { from = "/art-pieces" } = (location.state ?? {}) as { from?: string };
  const piece = pieces.find((p) => p.slug === slug);

  if (!piece) return <p className="message">Art piece not found</p>;

  return (
    <>
      <Link className="back-link" to={from}>
        <span aria-hidden="true">←</span>&nbsp;Back
      </Link>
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
        <ColorPalette colors={piece.colors} />
        <Comments comments={comments(piece.slug)} />
        <CommentForm
          onSubmitComment={(text) => onAddComment(piece.slug, text)}
        />
      </article>
    </>
  );
}
