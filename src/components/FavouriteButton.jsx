import { useFavourites } from '../context/FavouritesContext';
import { useUser } from '../context/UserContext';

export default function FavouriteButton({ listingId }) {
  const { user } = useUser();
  const { ids, toggle } = useFavourites();
  if (!user) return null;
  const saved = ids.includes(listingId);
  return (
    <button aria-pressed={saved} onClick={() => toggle(listingId)}>
      {saved ? '♥ Saved' : '♡ Save'}
    </button>
  );
}