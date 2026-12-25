import { Link } from 'react-router-dom';
import { discount, imageUrl, money } from '../utils/format';
import ListingBadge from './ListingBadge';

export default function ListingCard({ listing, children }) {
  const { originalPrice, dietaryTags } = listing.attributes;
  return (
    <article className="card">
      <img src={imageUrl(listing.images[0])} alt={listing.title} />
      <h3><Link to={'/listings/' + listing.id}>{listing.title}</Link></h3>
      <p>
        <strong>{money(listing.price)}</strong> <s>{money(originalPrice)}</s>{' '}
        <span className="badge green">-{discount(originalPrice, listing.price)}%</span>
      </p>
      <p>{listing.availableQuantity} of {listing.quantity} left <ListingBadge listing={listing} /></p>
      {dietaryTags.length > 0 && <p className="muted">{dietaryTags.join(', ')}</p>}
      <div className="row">{children}</div>
    </article>
  );
}