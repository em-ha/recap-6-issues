import FavoriteButton from "../../components/FavoriteButton";
import type { ArtPiece } from "../../types";
import { entries } from "../entries";
import { Item, State } from "../Item";

export default function Atoms({ piece }: { piece: ArtPiece }) {
  const noop = () => {};

  return (
    <>
      <h2>Atoms</h2>
      <Item entry={entries.favoriteButton}>
        {["off", "on"].map((state) => (
          <State key={state} label={state}>
            <div className="styleguide-anchor">
              <FavoriteButton
                isFavorite={state === "on"}
                onToggle={noop}
                pieceName={`Example ${state}`}
              />
            </div>
          </State>
        ))}
      </Item>
      <Item entry={entries.artworkImage}>
        <State label="cropped">
          <figure className="art-piece">
            <img src={piece.imageSource} alt={piece.name} />
          </figure>
        </State>
        <State label="whole">
          <div className="details">
            <img src={piece.imageSource} alt={piece.name} />
          </div>
        </State>
      </Item>
      <Item entry={entries.swatch}>
        <ul className="palette">
          <li
            aria-label={piece.colors[0]}
            style={{ backgroundColor: piece.colors[0] }}
          />
        </ul>
      </Item>
      <Item entry={entries.formControls}>
        <State label="input">
          <input type="text" aria-label="Example input" />
        </State>
        <State label="button">
          <button type="button">Add comment</button>
        </State>
        <State label="disabled">
          <button type="button" disabled>
            Add comment
          </button>
        </State>
      </Item>
      <Item entry={entries.textAndLink}>
        <h2>Heading level 2</h2>
        <h3>Heading level 3</h3>
        <p>
          Body text with a <a href="#">link</a>.
        </p>
      </Item>
    </>
  );
}
