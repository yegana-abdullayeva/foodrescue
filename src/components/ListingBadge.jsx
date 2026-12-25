export default function ListingBadge({ listing }) {
  if (listing.status === 'archived') return <span className="badge">Archived</span>;
  if (listing.status === 'inactive') return <span className="badge">Inactive</span>;
  if (listing.expired) return <span className="badge red">Expired</span>;
  if (listing.requestable) return <span className="badge green">Available</span>;
  if (listing.availableQuantity === 0) return <span className="badge red">Sold out</span>;
  return <span className="badge">Not available</span>;
}