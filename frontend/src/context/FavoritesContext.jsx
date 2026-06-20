import { createContext, useState, useEffect, useContext } from 'react';
import * as favoriteService from '../services/favoriteService';
import { AuthContext } from './AuthContext';




export const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const auth = useContext(AuthContext);
  const user = auth?.user;

  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoriteProperties, setFavoriteProperties] = useState([]);
  const [loading, setLoading] = useState(false);

  
  useEffect(() => {
    if (user) {
      loadFavorites();
    } else {
      
      
      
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

    
    if (currentlyFavorited) {
      setFavoriteIds((prev) => prev.filter((id) => id !== propertyId));
      setFavoriteProperties((prev) => prev.filter((p) => p._id !== propertyId));
      try {
        await favoriteService.removeFavorite(propertyId);
      } catch (err) {
        
        console.error('Failed to remove favorite:', err.message);
        loadFavorites();
      }
    } else {
      setFavoriteIds((prev) => [...prev, propertyId]);
      try {
        await favoriteService.addFavorite(propertyId);
        loadFavorites(); 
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

