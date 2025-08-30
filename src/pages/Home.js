import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryChart from "../components/SummaryChart";

export default function Home() {
  const [expenses, setExpenses] = useState([]);
  const navigate = useNavigate();

  const userInfo = localStorage.getItem("userInfo");
  useEffect(() => { if (!userInfo) navigate("/login"); }, [userInfo, navigate]);

  const load = async () => {
    const { data } = await API.get("/expenses");
    setExpenses(data);
  };

  const del = async (id) => {
    await API.delete(`/expenses/${id}`);
    load();
  };

  const edit = async (exp) => {
    const title = prompt("New title", exp.title);
    if (title === null) return;
    const amount = Number(prompt("New amount", exp.amount));
    const category = prompt("New category", exp.category);
    await API.put(`/expenses/${exp._id}`, { title, amount, category });
    load();
  };

  useEffect(() => { load(); }, []);

  return (
    <div style={{ maxWidth: 900, margin: "1rem auto", padding: "0 1rem" }}>
      <h2>Expense Tracker</h2>
      <ExpenseForm onAdded={load} />
      <SummaryChart expenses={expenses} />
      <ExpenseList expenses={expenses} onDelete={del} onEdit={edit} />
    </div>
  );
}
