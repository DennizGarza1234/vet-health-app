import { useState } from "react";
import { supabase } from "../supabaseClient";
import BackButton from "../components/BackButton";
import { useNavigate } from "react-router-dom";

function AddPet() {
  const [name, setName] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");

  const navigate = useNavigate();

  const handleAddPet = async () => {
    const { error } = await supabase.from("pets").insert([
      {
        name,
        breed,
        age: parseInt(age),
        weight: parseFloat(weight),
      },
    ]);

    if (error) {
      console.log("FULL ERROR:", error);
      alert(error.message);
    } else {
      alert("Pet added!");

      setName("");
      setBreed("");
      setAge("");
      setWeight("");

      navigate("/dashboard");
    }
  };

  return (
    <div>
    <BackButton />

      <h1>Add Pet</h1>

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

      <button onClick={handleAddPet}>
        Add Pet
      </button>
    </div>
  );
}

export default AddPet;
