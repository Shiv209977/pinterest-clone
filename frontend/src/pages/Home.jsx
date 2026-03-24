import { useEffect, useState } from "react";
import { getAllPins, deletePin } from "../api/api";
import PinCard from "../components/PinCard";
import "./Home.css";

const FILTERS = ["All", "Home decor", "Recipes", "Travel", "Fashion", "Art", "Fitness", "DIY", "Technology", "Nature"];

export default function Home() {
  const [pins, setPins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getAllPins();
        setPins(data);
      } catch {
        setError("Could not load pins — make sure the backend is running.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deletePin(id);
      setPins((prev) => prev.filter((p) => p._id !== id));
    } catch { alert("Could not delete pin."); }
  };

  return (
    <div className="page home-page">
      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-chip ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >{f}</button>
        ))}
      </div>

      {loading && <div className="spinner" />}

      {error && (
        <div className="home-message error">
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && pins.length === 0 && (
        <div className="home-message">
          <p style={{ fontSize: 32 }}>📌</p>
          <p>No pins yet. Be the first to create one!</p>
        </div>
      )}

      {!loading && pins.length > 0 && (
        <div className="pin-masonry">
          {pins.map((pin) => (
            <PinCard key={pin._id} pin={pin} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
