import { useState, useEffect } from 'react';
import { sweetsApi } from '../api/sweets';
import { Sweet } from '../types';

export const useSweets = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const data = await sweetsApi.getAll();
      setSweets(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch sweets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  return { sweets, loading, error, refetch: fetchSweets };
};
