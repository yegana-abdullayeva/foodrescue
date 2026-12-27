import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const FavouritesContext = createContext(null);
export const useFavourites = () => useContext(FavouritesContext);

export function FavouritesProvider({ userId, children }) {
  const [ids, setIds] = useLocalStorage('favourites-' + userId, []);

  function toggle(id) {
    if (ids.includes(id)) setIds(ids.filter((item) => item !== id));
    else setIds([...ids, id]);
  }

  return <FavouritesContext.Provider value={{ ids, toggle }}>{children}</FavouritesContext.Provider>;
}