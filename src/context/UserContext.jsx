import { createContext, useContext, useEffect, useState } from 'react';
import { apiAll } from '../api/api';
import { useLocalStorage } from '../hooks/useLocalStorage';

const UserContext = createContext(null);
export const useUser = () => useContext(UserContext);

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useLocalStorage('userId', '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadUsers() {
    try {
      const result = await apiAll('/users?order=asc');
      setUsers(result.data);
      setError('');
    } catch (problem) {
      setError(problem.message);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const user = users.find((item) => item.id === userId);
  const isBusiness = Boolean(user?.roles.includes('provider'));
  const nameOf = (id) => {
    const found = users.find((item) => item.id === id);
    return found?.attributes.businessName ?? found?.name ?? id;
  };

  const value = { users, user, userId, setUserId, isBusiness, nameOf, loadUsers, loading, error };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}