import { Route, Routes } from "react-router";
import useSWR from "swr";

import ArtPieces from "./components/ArtPieces";
import { fetcher } from "./fetcher";
import "./styles.css";

const ART_PIECES_URL = "https://example-apis.vercel.app/api/art";

export default function App() {
  const {
    data: pieces = [],
    error,
    isLoading,
  } = useSWR(ART_PIECES_URL, fetcher);

  function renderGallery() {
    if (isLoading) return <p>Loading art pieces…</p>;
    if (error) return <p>Could not load the art pieces.</p>;
    return <ArtPieces pieces={pieces} />;
  }

  return (
    <main>
      <h1>Art Gallery</h1>
      <Routes>
        <Route path="/" element={<p>Start building your app here.</p>} />
        <Route path="/art-pieces" element={renderGallery()} />
      </Routes>
    </main>
  );
}
