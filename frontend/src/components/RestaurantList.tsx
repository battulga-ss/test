import { useRestaurants } from "../hooks/useRestaurants";
import { Link } from "react-router-dom";
import "../index.css"; 

const RestaurantList = () => {
  const { restaurants, page, setPage, search, setSearch, totalPages, loading, error } = useRestaurants();

  return (
    <div className="container">
      <h1>Restaurant List</h1>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <p style={{ textAlign: "center", color: "#6b7280" }}>Loading...</p>}
      {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}
      <ul className="restaurant-list">
        {restaurants.map(r => (
          <li key={r._id} className="restaurant-card">
            <Link to={`/restaurants/${r._id}`}>
              <h3>{r.name}</h3>
            </Link>
            <p><b>Cuisine:</b> {r.cuisine}</p>
            <p><b>Borough:</b> {r.borough}</p>
            <p><b>Address:</b> {r.address.building} {r.address.street}, {r.address.zipcode}</p>
          </li>
        ))}
      </ul>
      <div className="pagination">
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
        <span> {page} / {totalPages} </span>
        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
      </div>
    </div>
  );
};

export default RestaurantList;