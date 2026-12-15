import { Heart } from "lucide-react";

type FavoriteButtonProps = {
  isFavorite: boolean;
  onToggle: () => void;
  pieceName: string;
};

export default function FavoriteButton({
  isFavorite,
  onToggle,
  pieceName,
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      className="favorite-button"
      aria-pressed={isFavorite}
      aria-label={
        isFavorite
          ? `Remove ${pieceName} from favorites`
          : `Add ${pieceName} to favorites`
      }
      onClick={onToggle}
    >
      <Heart aria-hidden="true" fill={isFavorite ? "currentColor" : "none"} />
    </button>
  );
}
