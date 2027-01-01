import { Route, Routes } from 'react-router-dom';
import { useUser } from './context/UserContext';
import { FavouritesProvider } from './context/FavouritesContext';
import Navbar from './components/Navbar';
import RequireUser from './components/RequireUser';
import { ErrorMessage, Loading } from './components/Messages';
import Discover from './pages/Discover';
import Favourites from './pages/Favourites';
import NotFound from './pages/NotFound';
import MyListings from './pages/MyListings';
import Transactions from './pages/Transactions';

export default function App() {
  const { userId, loading, error, loadUsers } = useUser();
  if (loading) return <Loading />;
  if (error) return <ErrorMessage text={error} onRetry={loadUsers} />;

  return (
    <FavouritesProvider key={userId} userId={userId}>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Discover />} />

          <Route element={<RequireUser />}>
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/transactions" element={<Transactions />} />
          </Route>
          
          <Route element={<RequireUser role="business" />}>
            <Route path="/my-listings" element={<MyListings />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </FavouritesProvider>
  );
}