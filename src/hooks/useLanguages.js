import { useState, useEffect } from 'react';
import { languageAPI } from '../services/apiService';

// Custom hook for managing languages data
export const useLanguages = () => {
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await languageAPI.getAll();
        
        // Transform the data to match frontend expectations
        const transformedLanguages = [
          { id: 'all', name: 'All Languages', count: response.reduce((sum, lang) => sum + lang.active_rooms, 0) },
          ...response.map(lang => ({
            id: lang.code,
            name: lang.name,
            count: lang.active_rooms
          }))
        ];
        
        setLanguages(transformedLanguages);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching languages:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLanguages();
  }, []);

  return { languages, loading, error };
};