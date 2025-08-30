import { useState } from "react";
import API from "../services/api";

export default function ExpenseForm({ onAdded }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/expenses", { title, amount: Number(amount), category });
    setTitle(""); setAmount(""); setCategory("");
    onAdded?.();
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      <input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} required />
      <input type="number" placeholder="Amount" value={amount} onChange={(e)=>setAmount(e.target.value)} required />
      <input placeholder="Category" value={category} onChange={(e)=>setCategory(e.target.value)} required />
      <button type="submit">Add</button>
    </form>
  );
}
