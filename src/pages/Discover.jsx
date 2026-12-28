import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { toQepik } from '../utils/format';
import ListingFilters from '../components/ListingFilters';
import ListingCard from '../components/ListingCard';
import Pagination from '../components/Pagination';
import { Empty, ErrorMessage, Loading } from '../components/Messages';
import FavouriteButton from '../components/FavouriteButton';

const EMPTY_FILTERS = {
  search: '', categoryId: '', minPrice: '', maxPrice: '', available: '',
  dietaryTag: '', minDiscount: '', pickupDate: '', sort: 'createdAt-desc',
};

function buildPath(filters, page) {
  const [sort, order] = filters.sort.split('-');
  const params = new URLSearchParams({ page, limit: 12, sort, order });
  for (const name of ['categoryId', 'available', 'dietaryTag', 'minDiscount', 'pickupDate']) {
    if (filters[name]) params.set(name, filters[name]);
  }
  if (filters.search.trim()) params.set('search', filters.search.trim());
  if (filters.minPrice) params.set('minPrice', toQepik(filters.minPrice));
  if (filters.maxPrice) params.set('maxPrice', toQepik(filters.maxPrice));
  return '/listings?' + params;
}

function checkPrices({ minPrice, maxPrice }) {
  if (Number(minPrice) < 0 || Number(maxPrice) < 0) return 'Price cannot be negative.';
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) return 'Min price is greater than max price.';
  return '';
}

export default function Discover() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const priceError = checkPrices(filters);
  const categories = useFetch('/categories');
  const listings = useFetch(priceError ? null : buildPath(filters, page));

  function changeFilter(name, value) {
    setFilters({ ...filters, [name]: value });
    setPage(1); 
  }

  function reset() {
    setFilters(EMPTY_FILTERS);
    setPage(1);
  }

  return (
    <>
      <h1>Discover surplus food</h1>
      <ListingFilters filters={filters} categories={categories.data ?? []} onChange={changeFilter} onReset={reset} />
      <ErrorMessage text={priceError} />
      {!priceError && <ErrorMessage text={listings.error} onRetry={listings.reload} />}
      {!priceError && listings.loading && <Loading />}
      {!priceError && listings.data && (
        <>
          <p>{listings.pagination.totalItems} results</p>
          {listings.data.length === 0 && <Empty text="Nothing found. Try other filters." />}
          <div className="grid">
            {listings.data.map((listing) => (
              <ListingCard key={listing.id} listing={listing}>
                    <FavouriteButton listingId={listing.id} />
               </ListingCard>
            ))}
          </div>
          <Pagination pagination={listings.pagination} onChange={setPage} />
        </>
      )}
    </>
  );
}