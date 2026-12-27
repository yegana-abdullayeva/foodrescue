import { useFavourites } from '../context/FavouritesContext';
import { useFetch } from '../hooks/useFetch';
import ListingCard from '../components/ListingCard';
import FavouriteButton from '../components/FavouriteButton';
import { Empty, ErrorMessage, Loading } from '../components/Messages';

function FavouriteItem({ id }) {
  const { data: listing, error } = useFetch('/listings/' + id);
  if (error) return <div className="card"><ErrorMessage text={error} /><FavouriteButton listingId={id} /></div>;
  if (!listing) return <Loading />;
  return <ListingCard listing={listing}><FavouriteButton listingId={id} /></ListingCard>;
}

export default function Favourites() {
  const { ids } = useFavourites();
  return (
    <>
      <h1>Favourites</h1>
      {ids.length === 0 && <Empty text="You have no favourites yet." />}
      <div className="grid">{ids.map((id) => <FavouriteItem key={id} id={id} />)}</div>
    </>
  );
}