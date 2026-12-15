import type { ReactNode } from "react";
import { Route, Routes } from "react-router";
import useSWR from "swr";

import ArtPieces from "./components/ArtPieces";
import Spotlight from "./components/Spotlight";
import { fetcher } from "./fetcher";
import type { ArtPiece } from "./types";
import "./styles.css";

const ART_PIECES_URL = "https://example-apis.vercel.app/api/art";

export default function App() {
  const {
    data: pieces = [],
    error,
    isLoading,
  } = useSWR(ART_PIECES_URL, fetcher);

  function renderWithPieces(render: (pieces: ArtPiece[]) => ReactNode) {
    if (isLoading) return <p>Loading art pieces…</p>;
    if (error) return <p>Could not load the art pieces.</p>;
    return render(pieces);
  }

  return (
    <main>
      <h1>Art Gallery</h1>
      <Routes>
        <Route
          path="/"
          element={renderWithPieces((p) => (
            <Spotlight pieces={p} />
          ))}
        />
        <Route
          path="/art-pieces"
          element={renderWithPieces((p) => (
            <ArtPieces pieces={p} />
          ))}
        />
      </Routes>
    </main>
  );
}
