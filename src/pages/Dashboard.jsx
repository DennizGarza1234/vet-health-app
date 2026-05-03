import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
  const [pets, setPets] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  // fetch pets
  const fetchPets = async () => {
    const { data, error } = await supabase.from("pets").select("*");

    if (error) {
      console.log("Error fetching pets:", error);
    } else {
      setPets(data);
    }
  };

  // delete pet
  const deletePet = async (id) => {
    await supabase.from("pets").delete().eq("id", id);
    fetchPets();
  };

  useEffect(() => {
    fetchPets();
  }, [location]);

  return (
    <div>
      <h1>Dashboard</h1>

      {pets.length === 0 ? (
        <p>No pets found</p>
      ) : (
        pets.map((pet) => (
          <div
            key={pet.id}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>{pet.name}</h3>
            <p>Breed: {pet.breed}</p>
            <p>Age: {pet.age}</p>
            <p>Weight: {pet.weight}</p>

            <button onClick={() => deletePet(pet.id)}>
              Delete
            </button>
          </div>
        ))
      )}

      <br />

      <button onClick={() => navigate("/add-pet")}>
        Add Pet
      </button>
    </div>
  );
}

export default Dashboard;
