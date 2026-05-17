import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Fetch pets
  const fetchPets = async () => {
    setLoading(true);
    setErrorMessage("");

    const { data, error } = await supabase
      .from("pets")
      .select("*");

    if (error) {
      console.log("Error fetching pets:", error);
      setErrorMessage("Failed to load pets.");
    } else {
      setPets(data);
    }

    setLoading(false);
  };

  // Delete pet
  const deletePet = async (id) => {
    const { error } = await supabase
      .from("pets")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("Error deleting pet:", error);
      alert("Failed to delete pet.");
    } else {
      fetchPets();
    }
  };

  useEffect(() => {
    fetchPets();
  }, [location]);

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        Pet Dashboard
      </h1>

      {loading ? (
        <p>Loading pets...</p>
      ) : errorMessage ? (
        <p style={{ color: "red" }}>{errorMessage}</p>
      ) : pets.length === 0 ? (
        <p>No pets found.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {pets.map((pet) => (
            <div
              key={pet.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "16px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                backgroundColor: "#fff",
              }}
            >
              <h2>{pet.name}</h2>

              <p>
                <strong>Breed:</strong> {pet.breed}
              </p>

              <p>
                <strong>Age:</strong> {pet.age}
              </p>

              <p>
                <strong>Weight:</strong> {pet.weight}
              </p>

              <button
                onClick={() => deletePet(pet.id)}
                style={{
                  marginTop: "10px",
                  padding: "8px 12px",
                  backgroundColor: "#d9534f",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: "30px", textAlign: "center" }}>
        <button
          onClick={() => navigate("/add-pet")}
          style={{
            padding: "10px 16px",
            backgroundColor: "#0275d8",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Add Pet
        </button>
      </div>
    </div>
  );
}

export default Dashboard;