import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // fetch pets
  const fetchPets = async () => {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.from("pets").select("*");

    if (error) {
      console.log("Error fetching pets:", error);
      setError("Failed to load pets.");
      setPets([]);
    } else {
      setPets(data || []);
    }

    setLoading(false);
  };

  // delete pet
  const deletePet = async (id) => {
    const { error } = await supabase.from("pets").delete().eq("id", id);

    if (error) {
      console.log("Error deleting pet:", error);
      return;
    }

    // refresh list after delete
    fetchPets();
  };

  useEffect(() => {
    fetchPets();
  }, [location]);

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "20px" }}>Pet Dashboard</h1>

      {loading && <p>Loading pets...</p>}

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {!loading && !error && pets.length === 0 && (
        <p>No pets found. Add your first pet to get started.</p>
      )}

      {!loading &&
        !error &&
        pets.map((pet) => (
          <div
            key={pet.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              margin: "10px 0",
              padding: "12px",
              background: "#f9f9f9",
            }}
          >
            <h3>{pet.name}</h3>
            <p>Breed: {pet.breed}</p>
            <p>Age: {pet.age}</p>
            <p>Weight: {pet.weight}</p>

            <button
              onClick={() => deletePet(pet.id)}
              style={{
                background: "#e74c3c",
                color: "white",
                border: "none",
                padding: "6px 10px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Delete
            </button>
          </div>
        ))}

      <br />

      <button
        onClick={() => navigate("/add-pet")}
        style={{
          marginTop: "15px",
          padding: "10px 15px",
          cursor: "pointer",
        }}
      >
        Add Pet
      </button>
    </div>
  );
}

export default Dashboard;