export type ArtPiece = {
  slug: string;
  name: string;
  artist: string;
  imageSource: string;
  year: string;
  genre: string;
};

export type ArtPieceInfo = {
  slug: string;
  isFavorite: boolean;
};

export type ArtPieceComment = {
  text: string;
  date: string;
};
