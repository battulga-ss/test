import { useState, useEffect } from "react";
import { fetchRestaurantById } from "../api/restaurants";
import type { Restaurant } from "../types/restaurant"; 

export const useRestaurant = (id: string | undefined) => {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchRestaurantById(id);
        setRestaurant(data);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  return { restaurant, loading, error };
};