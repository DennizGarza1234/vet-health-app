import { useNavigate } from "react-router-dom";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      style={{
        padding: "8px 12px",
        marginBottom: "10px",
        border: "none",
        borderRadius: "6px",
        background: "#ddd",
        cursor: "pointer"
      }}
    >
      ← Back
    </button>
  );
}

export default BackButton;
