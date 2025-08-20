import { useState, useEffect, useMemo } from 'react';
import { roomAPI } from '../services/apiService';

// Custom hook for managing rooms data
export const useRooms = (filters = {}) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  // Memoize filters to prevent unnecessary API calls
  const memoizedFilters = useMemo(() => filters, [JSON.stringify(filters)]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await roomAPI.getAll(memoizedFilters);
      setRooms(response.rooms || []);
      setTotal(response.total || 0);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching rooms:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch rooms when filters change
  useEffect(() => {
    fetchRooms();
  }, [memoizedFilters]);

  // Join room function
  const joinRoom = async (roomId, username = 'User') => {
    try {
      await roomAPI.join(roomId, username);
      // Refresh rooms after joining
      await fetchRooms();
      return { success: true };
    } catch (err) {
      console.error('Error joining room:', err);
      return { success: false, error: err.message };
    }
  };

  // Leave room function
  const leaveRoom = async (roomId, username = 'User') => {
    try {
      await roomAPI.leave(roomId, username);
      // Refresh rooms after leaving
      await fetchRooms();
      return { success: true };
    } catch (err) {
      console.error('Error leaving room:', err);
      return { success: false, error: err.message };
    }
  };

  return {
    rooms,
    loading,
    error,
    total,
    joinRoom,
    leaveRoom,
    refetch: fetchRooms
  };
};