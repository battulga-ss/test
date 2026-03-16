import { useParams, Link } from "react-router-dom";
import { useRestaurant } from "../hooks/useRestaurant";

const RestaurantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { restaurant, loading, error } = useRestaurant(id);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!restaurant) return <p>Restaurant not found</p>;

  return (
    <div>
      <h2>{restaurant.name}</h2>
      <p>Cuisine: {restaurant.cuisine}</p>
      <p>Borough: {restaurant.borough}</p>
      <p>Address: {restaurant.address.building} {restaurant.address.street}, {restaurant.address.zipcode}</p>
      <Link to="/">Back to list</Link>
    </div>
  );
};

export default RestaurantDetail;