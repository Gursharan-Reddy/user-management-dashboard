import { useState, useEffect, useCallback } from 'react';
import { fetchRemoteUsers } from '../api/userService';
import { mapRawUserToSchema } from '../utils/helpers';

/**
 * Custom Orchestration State Hook
 * Manages clean async fetching workflows, processing state boundaries, and visual runtime alert flags.
 */
export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadInitialUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchRemoteUsers();
      const normalizedData = response.data.map(mapRawUserToSchema);
      setUsers(normalizedData);
    } catch (err) {
      console.error('API Context Error:', err);
      setError('Unable to fetch runtime users. Please check network connectivity parameters.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    loadInitialUsers();
  }, [loadInitialUsers]);

  return { users, setUsers, isLoading, error, reload: loadInitialUsers };
};