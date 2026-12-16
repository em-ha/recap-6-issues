import { getRandomArtPiece } from "./getRandomArtPiece";
import type { ArtPiece } from "./types";

const pieces: ArtPiece[] = ["a", "b", "c", "d"].map((slug) => ({
  slug,
  name: `Piece ${slug}`,
  artist: `Artist ${slug}`,
  imageSource: `https://example.com/${slug}.jpg`,
  year: "2000",
  genre: `Genre ${slug}`,
  colors: ["#37412E"],
}));

afterEach(() => {
  vi.restoreAllMocks();
});

test("returns the piece at the index given by Math.random", () => {
  vi.spyOn(Math, "random").mockReturnValue(0.5);

  expect(getRandomArtPiece(pieces)).toBe(pieces[2]);
});
