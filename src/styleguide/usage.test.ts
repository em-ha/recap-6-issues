import { usedInOf, usesOf } from "./usage";

const source = `
import { Heart } from "lucide-react";
import { Link } from "react-router";

import type { ArtPiece } from "../types";
import FavoriteButton from "./FavoriteButton";

export default function Card() {
  return (
    <nav>
      <figure className="card wide">
        <Link to="/">
          <Heart />
        </Link>
        <FavoriteButton />
      </figure>
    </nav>
  );
}
`;

const css = `
:root {
  --space-1: 0.25rem;
  --color-ink: #222;
}

/* .card { gap: var(--space-9); } */
.card img {
  margin: var(--space-1);
}

nav a.active,
.other {
  color: var(--color-ink);
}

.card-list {
  gap: var(--space-2);
}
`;

test("lists the components, library elements and tokens a component uses", () => {
  const labels = { FavoriteButton: "Favorite button" };

  expect(usesOf(source, css, labels)).toEqual([
    "Favorite button",
    "link",
    "heart icon",
    "--space-1",
    "--color-ink",
  ]);
});

test("lists the files that import a component", () => {
  const sources = {
    Card: 'import Button from "./Button";',
    Button: "export default function Button() {}",
    Panel: 'import Card from "./Card";',
    App: 'import Button from "./components/Button";',
  };
  const labels = { Card: "Art card", Button: "Big button" };

  expect(usedInOf("Button", sources, labels)).toEqual(["Art card", "App"]);
  expect(usedInOf("Panel", sources, labels)).toEqual([]);
});

test("finds renamed, mixed and lazy imports of a component", () => {
  const sources = {
    Renamed: 'import Picture from "./Button";',
    Mixed: 'import Button, { type ButtonProps } from "./Button";',
    Lazy: 'const Button = lazy(() => import("./components/Button"));',
    Named: 'import {\n  variants,\n} from "./Button";',
    TypeOnly: 'import type { ButtonProps } from "./Button";',
  };
  const labels = { Button: "Big button" };

  expect(usedInOf("Button", sources, labels)).toEqual([
    "Renamed",
    "Mixed",
    "Lazy",
    "Named",
  ]);
  expect(usesOf(sources.Renamed, "", labels)).toEqual(["Big button"]);
  expect(usesOf(sources.Lazy, "", labels)).toEqual(["Big button"]);
});
