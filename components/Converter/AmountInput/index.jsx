import React from "react";

// Campo numérico onde o usuário digita o valor
const AmountInput = ({ value, onChange }) => (
  <input
    type="number"
    placeholder="Digite o valor"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    style={{
      width: "100%",
      padding: "10px",
      borderRadius: "6px",
      border: "1px solid #ccc",
      marginTop: "10px",
      fontSize: "16px",
    }}
  />
);

export default AmountInput;
