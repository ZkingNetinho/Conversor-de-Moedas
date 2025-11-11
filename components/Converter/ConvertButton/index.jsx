import React from "react";

const ConvertButton = ({ onClick, loading }) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      style={{
        width: "100%",
        padding: "10px",
        marginTop: "15px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: loading ? "#555" : "#4CAF50",
        color: "white",
        fontWeight: "bold",
        cursor: loading ? "not-allowed" : "pointer",
      }}
    >
      {loading ? "Convertendo..." : "Converter"}
    </button>
  );
};

export default ConvertButton;
