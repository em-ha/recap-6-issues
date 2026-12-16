import { useState } from "react";
import { Navigate, NavLink, Route, Routes } from "react-router";

import type { ArtPiece } from "../types";
import Atoms from "./levels/Atoms";
import Gaps from "./levels/Gaps";
import Molecules from "./levels/Molecules";
import Organisms from "./levels/Organisms";
import Screens from "./levels/Screens";
import TokensPage from "./levels/TokensPage";
import "./styleguide.css";

const links = [
  ["tokens", "Tokens"],
  ["atoms", "Atoms"],
  ["molecules", "Molecules"],
  ["organisms", "Organisms"],
  ["pages", "Templates and pages"],
  ["gaps", "Gaps"],
];

export default function StyleGuide({ pieces }: { pieces: ArtPiece[] }) {
  const [isOpen, setIsOpen] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const piece = pieces[0];

  if (!piece) return <p>No art pieces to show</p>;

  const isFavorite = (slug: string) => favorites.includes(slug);
  const toggleFavorite = (slug: string) =>
    setFavorites((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug]
    );

  return (
    <div className="styleguide">
      {isOpen && (
        <nav id="styleguide-drawer" className="styleguide-drawer">
          <strong>Style guide</strong>
          {links.map(([path, title]) => (
            <NavLink key={path} to={`/styleguide/${path}`}>
              {title}
            </NavLink>
          ))}
        </nav>
      )}
      <main className="styleguide-page">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="styleguide-drawer"
          onClick={() => setIsOpen((open) => !open)}
        >
          Menu
        </button>
        <Routes>
          <Route index element={<Navigate to="/styleguide/tokens" replace />} />
          <Route path="tokens" element={<TokensPage />} />
          <Route path="atoms" element={<Atoms piece={piece} />} />
          <Route path="molecules" element={<Molecules piece={piece} />} />
          <Route
            path="organisms"
            element={
              <Organisms
                pieces={pieces}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="pages" element={<Screens piece={piece} />} />
          <Route path="gaps" element={<Gaps />} />
          <Route
            path="*"
            element={<Navigate to="/styleguide/tokens" replace />}
          />
        </Routes>
      </main>
    </div>
  );
}
