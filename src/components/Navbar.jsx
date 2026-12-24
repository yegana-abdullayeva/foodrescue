import { NavLink } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Navbar() {
  const { users, user, userId, setUserId, isBusiness } = useUser();
  const businesses = users.filter((item) => item.roles.includes('provider'));
  const customers = users.filter((item) => !item.roles.includes('provider'));

  return (
    <header>
      <strong>FoodRescue</strong>
      <nav>
        <NavLink to="/">Discover</NavLink>
        {user && <NavLink to="/dashboard">Dashboard</NavLink>}
        {user && isBusiness && <NavLink to="/my-listings">My batches</NavLink>}
        {user && <NavLink to="/transactions">Reservations</NavLink>}
        {user && !isBusiness && <NavLink to="/planner">Pickup planner</NavLink>}
        {user && <NavLink to="/favourites">Favourites</NavLink>}
        {user && <NavLink to="/profile">Profile</NavLink>}
      </nav>
      <label className="account">
        {user ? (isBusiness ? 'Business' : 'Customer') : 'Account'}
        <select value={user ? userId : ''} onChange={(event) => setUserId(event.target.value)}>
          <option value="">Select user</option>
          <optgroup label="Businesses">
            {businesses.map((item) => (
              <option key={item.id} value={item.id}>{item.name} ({item.attributes.businessName})</option>
            ))}
          </optgroup>
          <optgroup label="Customers">
            {customers.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </optgroup>
        </select>
      </label>
    </header>
  );
}