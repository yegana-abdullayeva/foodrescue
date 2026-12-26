import { Route, Routes } from 'react-router-dom';
import { useUser } from './context/UserContext';
import Navbar from './components/Navbar';
import { ErrorMessage, Loading } from './components/Messages';
import NotFound from './pages/NotFound';
import Discover from './pages/Discover';

export default function App() {
  const { userId, loading, error, loadUsers } = useUser();
  if (loading) return <Loading />;
  if (error) return <ErrorMessage text={error} onRetry={loadUsers} />;

  return (
    <div key={userId}>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Discover />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}