import ArtPiecePreview from "../../components/ArtPiecePreview";
import ColorPalette from "../../components/ColorPalette";
import CommentForm from "../../components/CommentForm";
import type { ArtPiece } from "../../types";
import { entries } from "../entries";
import { comment } from "../sample";
import { Item, State } from "../Item";

export default function Molecules({ piece }: { piece: ArtPiece }) {
  const noop = () => {};

  return (
    <>
      <h2>Molecules</h2>
      <Item entry={entries.preview}>
        {["not favorite", "favorite"].map((state) => (
          <State key={state} label={state}>
            <ArtPiecePreview
              piece={piece}
              isFavorite={state === "favorite"}
              onToggleFavorite={noop}
            />
          </State>
        ))}
      </Item>
      <Item entry={entries.commentForm}>
        <State label="disabled until you type">
          <CommentForm onSubmitComment={noop} />
        </State>
      </Item>
      <Item entry={entries.palette}>
        <ColorPalette colors={piece.colors} />
      </Item>
      <Item entry={entries.comment}>
        <ul className="comments">
          <li>
            {comment.text}
            <time dateTime={comment.date}>
              {new Date(comment.date).toLocaleString("en-GB")}
            </time>
          </li>
        </ul>
      </Item>
    </>
  );
}
