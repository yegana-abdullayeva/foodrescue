import { DIETARY_TAGS } from '../utils/format';

export default function ListingFilters({ filters, categories, onChange, onReset }) {
  const handle = (event) => onChange(event.target.name, event.target.value);
  return (
    <form className="filters" onSubmit={(event) => event.preventDefault()}>
      <label>Search
        <input name="search" value={filters.search} onChange={handle} placeholder="bread, soup..." />
      </label>
      <label>Category
        <select name="categoryId" value={filters.categoryId} onChange={handle}>
          <option value="">All</option>
          {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </label>
      <label>Min price (AZN)
        <input name="minPrice" type="number" min="0" step="0.01" value={filters.minPrice} onChange={handle} />
      </label>
      <label>Max price (AZN)
        <input name="maxPrice" type="number" min="0" step="0.01" value={filters.maxPrice} onChange={handle} />
      </label>
      <label>Availability
        <select name="available" value={filters.available} onChange={handle}>
          <option value="">All</option>
          <option value="true">Available</option>
          <option value="false">Not available</option>
        </select>
      </label>
      <label>Dietary tag
        <select name="dietaryTag" value={filters.dietaryTag} onChange={handle}>
          <option value="">Any</option>
          {DIETARY_TAGS.map((tag) => <option key={tag}>{tag}</option>)}
        </select>
      </label>
      <label>Discount
        <select name="minDiscount" value={filters.minDiscount} onChange={handle}>
          <option value="">Any</option>
          <option value="25">25% or more</option>
          <option value="50">50% or more</option>
          <option value="70">70% or more</option>
        </select>
      </label>
      <label>Pickup date
        <input name="pickupDate" type="date" value={filters.pickupDate} onChange={handle} />
      </label>
      <label>Sort by
        <select name="sort" value={filters.sort} onChange={handle}>
          <option value="createdAt-desc">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="title-asc">Title: A to Z</option>
          <option value="updatedAt-desc">Recently updated</option>
        </select>
      </label>
      <button type="button" onClick={onReset}>Reset</button>
    </form>
  );
}