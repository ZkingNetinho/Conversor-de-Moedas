import React, { useState } from "react";
import AmountInput from "../AmountInput";
import SwapButton from "../SwapButton";
import ConvertButton from "../ConvertButton";
import ResultBox from "../ResultBox";
import { convertCurrency } from "../../../services/api";

// Componente principal do conversor (versão ajustada para usar services/api.js)
const Converter = () => {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("BRL");
  const [result, setResult] = useState(null);
  const [rate, setRate] = useState(null);
  const [date, setDate] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSwap = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
    setResult(null);
  };

  const handleConvert = async () => {
    if (!amount) {
      alert("Por favor, digite um valor!");
      return;
    }

    try {
      setLoading(true);

      // Usa a função convertCurrency definida em src/services/api.js
      const response = await convertCurrency(fromCurrency, toCurrency, Number(amount));

  // Guarda o valor numérico convertido (response.result) para deixar a formatação a cargo do ResultBox
  setResult(response.result);
      setRate(response.rate);
      setDate(response.lastUpdate);
    } catch (err) {
      console.error("Erro na conversão:", err);
      alert(`Erro ao converter: ${err && err.message ? err.message : String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "60px auto",
        backgroundColor: "#222",
        color: "#fff",
        padding: "20px",
        borderRadius: "10px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center" }}>💱 Sistema de Conversão</h2>

      <AmountInput value={amount} onChange={setAmount} />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "10px",
        }}
      >
        <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
          <option value="USD">USD</option>
          <option value="BRL">BRL</option>
          <option value="EUR">EUR</option>
        </select>

        <SwapButton onClick={handleSwap} />

        <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
          <option value="USD">USD</option>
          <option value="BRL">BRL</option>
          <option value="EUR">EUR</option>
        </select>
      </div>

      <ConvertButton onClick={handleConvert} loading={loading} />
      <ResultBox
        amount={amount}
        converted={result}
        rate={rate}
        date={date}
        base={fromCurrency}
        target={toCurrency}
      />
    </div>
  );
};

export default Converter;
