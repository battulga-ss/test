import axios from "axios";
import type { Restaurant } from "../types/restaurant";

const API_URL = "http://localhost:5000/restaurants";

export const fetchRestaurants = async (page = 1, limit = 12, search = "", cuisine = "", borough = "") => {
  const res = await axios.get(API_URL, {
    params: { page, limit, search, cuisine, borough },
  });
  return res.data as { restaurants: Restaurant[]; totalPages: number };
};

export const fetchRestaurantById = async (id: string) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data as Restaurant;
};