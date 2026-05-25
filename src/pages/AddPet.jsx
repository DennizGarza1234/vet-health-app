import { useState } from "react";
import { supabase } from "../supabaseClient";
import BackButton from "../components/BackButton";
import { useNavigate } from "react-router-dom";

function AddPet() {
  const [name, setName] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleAddPet = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    // Validation
    if (!name.trim()) {
      setErrorMessage("Pet name is required.");
      return;
    }

    if (!breed.trim()) {
      setErrorMessage("Breed is required.");
      return;
    }

    if (!age || parseInt(age) <= 0) {
      setErrorMessage("Please enter a valid age.");
      return;
    }

    if (!weight || parseFloat(weight) <= 0) {
      setErrorMessage("Please enter a valid weight.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("pets").insert([
      {
        name,
        breed,
        age: parseInt(age),
        weight: parseFloat(weight),
      },
    ]);

    setLoading(false);

    if (error) {
      console.log("FULL ERROR:", error);
      setErrorMessage(error.message);
    } else {
      setSuccessMessage("Pet added successfully!");

      setName("");
      setBreed("");
      setAge("");
      setWeight("");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    }
  };

  return (
    <div>
      <BackButton />

      <h1>Add Pet</h1>

      {errorMessage && (
        <p style={{ color: "red" }}>
          {errorMessage}
        </p>
      )}

      {successMessage && (
        <p style={{ color: "green" }}>
          {successMessage}
        </p>
      )}

      <input
        placeholder="Pet Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Breed"
        value={breed}
        onChange={(e) => setBreed(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Weight"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <br /><br />

      <button
        onClick={handleAddPet}
        disabled={loading}
      >
        {loading ? "Adding Pet..." : "Add Pet"}
      </button>
    </div>
  );
}

export default AddPet;