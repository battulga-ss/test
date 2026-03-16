import { useState, useEffect } from "react";
import { fetchRestaurants } from "../api/restaurants";
import type { Restaurant } from "../types/restaurant";

export const useRestaurants = (initialPage = 1, initialSearch = "", limit = 12) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [page, setPage] = useState(initialPage);
  const [search, setSearch] = useState(initialSearch);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchRestaurants(page, limit, search);
        setRestaurants(data.restaurants);
        setTotalPages(data.totalPages);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page, search, limit]);

  return { restaurants, page, setPage, search, setSearch, totalPages, loading, error };
};