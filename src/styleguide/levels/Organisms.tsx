import ArtPieces from "../../components/ArtPieces";
import Comments from "../../components/Comments";
import Spotlight from "../../components/Spotlight";
import type { ArtPiece } from "../../types";
import { entries } from "../entries";
import { comment } from "../sample";
import { Item, State } from "../Item";

type OrganismsProps = {
  pieces: ArtPiece[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
};

export default function Organisms({
  pieces,
  isFavorite,
  onToggleFavorite,
}: OrganismsProps) {
  const piece = pieces[0];

  return (
    <>
      <h2>Organisms</h2>
      <Item entry={entries.grid}>
        <ArtPieces
          pieces={pieces.slice(0, 3)}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      </Item>
      <Item entry={entries.comments}>
        <State label="empty">
          <Comments comments={[]} />
        </State>
        <State label="filled">
          <Comments comments={[comment]} />
        </State>
      </Item>
      <Item entry={entries.spotlight}>
        <Spotlight
          pieces={[piece]}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      </Item>
      <Item entry={entries.header} />
      <Item entry={entries.navigation} />
      <Item entry={entries.details} />
    </>
  );
}
