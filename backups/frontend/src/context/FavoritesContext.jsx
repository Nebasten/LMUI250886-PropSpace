import { createContext, useState, useEffect, useContext } from 'react';
import * as favoriteService from '../services/favoriteService';
import { AuthContext } from './AuthContext';

// favorites are now real data stored in MongoDB, linked to whichever user
// is logged in. we load the user's favorited property ids once they log in,
// and every toggle calls the actual API instead of just touching localStorage.
export const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const auth = useContext(AuthContext);
  const user = auth?.user;

  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoriteProperties, setFavoriteProperties] = useState([]);
  const [loading, setLoading] = useState(false);

  // whenever the logged in user changes (login/logout), reload their favorites
  useEffect(() => {
    if (user) {
      loadFavorites();
    } else {
      // logged out - clear everything. this is a legitimate sync-to-external-auth-state
      // reset, not a derived value, so we intentionally call setState here.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFavoriteIds([]);
      setFavoriteProperties([]);
    }
  }, [user]);

  async function loadFavorites() {
    setLoading(true);
    try {
      const properties = await favoriteService.getFavorites();
      setFavoriteProperties(properties);
      setFavoriteIds(properties.map((p) => p._id));
    } catch (err) {
      console.error('Could not load favorites:', err.message);
    } finally {
      setLoading(false);
    }
  }

  const toggleFavorite = async (propertyId) => {
    const currentlyFavorited = favoriteIds.includes(propertyId);

    // optimistically update the UI first so it feels instant, then call the api
    if (currentlyFavorited) {
      setFavoriteIds((prev) => prev.filter((id) => id !== propertyId));
      setFavoriteProperties((prev) => prev.filter((p) => p._id !== propertyId));
      try {
        await favoriteService.removeFavorite(propertyId);
      } catch (err) {
        // if the api call fails, put it back and let the user know via console
        console.error('Failed to remove favorite:', err.message);
        loadFavorites();
      }
    } else {
      setFavoriteIds((prev) => [...prev, propertyId]);
      try {
        await favoriteService.addFavorite(propertyId);
        loadFavorites(); // reload to get the full property data for this new favorite
      } catch (err) {
        console.error('Failed to add favorite:', err.message);
        setFavoriteIds((prev) => prev.filter((id) => id !== propertyId));
      }
    }
  };

  const isFavorite = (propertyId) => favoriteIds.includes(propertyId);

  return (
    <FavoritesContext.Provider
      value={{ favoriteIds, favoriteProperties, loading, toggleFavorite, isFavorite, loadFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

