import { lazy, Suspense, useState, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router";
import useSWR from "swr";

import ArtPieceDetails from "./components/ArtPieceDetails";
import ArtPieces from "./components/ArtPieces";
import Header from "./components/Header";
import Spotlight from "./components/Spotlight";
import { fetcher } from "./fetcher";
import type { ArtPiece, ArtPieceInfo } from "./types";
import "./styles.css";

const ART_PIECES_URL = "https://example-apis.vercel.app/api/art";

// only in development, so the style guide is left out of the live site
const StyleGuide = import.meta.env.DEV
  ? lazy(() => import("./styleguide/StyleGuide"))
  : null;

export default function App() {
  const {
    data: pieces = [],
    error,
    isLoading,
  } = useSWR(ART_PIECES_URL, fetcher);
  const { pathname } = useLocation();

  const [piecesInfo, setPiecesInfo] = useState<ArtPieceInfo[]>([]);

  function isFavorite(slug: string) {
    return piecesInfo.some((info) => info.slug === slug && info.isFavorite);
  }

  function updateInfo(
    slug: string,
    update: (info: ArtPieceInfo) => ArtPieceInfo
  ) {
    setPiecesInfo((current) =>
      current.some((info) => info.slug === slug)
        ? current.map((info) => (info.slug === slug ? update(info) : info))
        : [...current, update({ slug, isFavorite: false, comments: [] })]
    );
  }

  function toggleFavorite(slug: string) {
    updateInfo(slug, (info) => ({ ...info, isFavorite: !info.isFavorite }));
  }

  function getComments(slug: string) {
    return piecesInfo.find((info) => info.slug === slug)?.comments ?? [];
  }

  function addComment(slug: string, text: string) {
    const comment = { text, date: new Date().toISOString() };
    updateInfo(slug, (info) => ({
      ...info,
      comments: [comment, ...info.comments],
    }));
  }

  function renderWithPieces(render: (pieces: ArtPiece[]) => ReactNode) {
    if (isLoading) return <p className="message">Loading art pieces…</p>;
    if (error) return <p className="message">Could not load the art pieces.</p>;
    return render(pieces);
  }

  function renderFavorites(pieces: ArtPiece[]) {
    const favorites = pieces.filter((piece) => isFavorite(piece.slug));
    if (favorites.length === 0)
      return <p className="message">No favorites yet</p>;

    return (
      <ArtPieces
        pieces={favorites}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />
    );
  }

  // the style guide has its own layout, without the app's title and navigation
  if (StyleGuide && /^\/styleguide(\/|$)/.test(pathname)) {
    return (
      <Routes>
        <Route
          path="/styleguide/*"
          element={renderWithPieces((p) => (
            <Suspense fallback={<p>Loading style guide…</p>}>
              <StyleGuide pieces={p} />
            </Suspense>
          ))}
        />
      </Routes>
    );
  }

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={renderWithPieces((p) => (
              <Spotlight
                pieces={p}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          />
          <Route
            path="/art-pieces"
            element={renderWithPieces((p) => (
              <ArtPieces
                pieces={p}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          />
          <Route
            path="/art-pieces/:slug"
            element={renderWithPieces((p) => (
              <ArtPieceDetails
                pieces={p}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                comments={getComments}
                onAddComment={addComment}
              />
            ))}
          />
          <Route
            path="/favorites"
            element={renderWithPieces(renderFavorites)}
          />
          <Route path="*" element={<p className="message">Page not found</p>} />
        </Routes>
      </main>
    </>
  );
}
