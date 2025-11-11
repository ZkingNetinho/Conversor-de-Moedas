import React from "react";

// Botão que inverte as moedas "de" e "para"
const SwapButton = ({ onClick }) => (
  <button
    onClick={onClick}
    style={{
      backgroundColor: "#444",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      padding: "8px 12px",
      margin: "0 10px",
      cursor: "pointer",
      fontSize: "18px",
    }}
  >
    🔁
  </button>
);

export default SwapButton;
