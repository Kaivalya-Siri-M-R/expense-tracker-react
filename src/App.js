import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseChart from "./components/ExpenseChart";

function App() {

  const [expenses, setExpenses] = useState(() => {
  const savedExpenses =
    localStorage.getItem("expenses");

  return savedExpenses
    ? JSON.parse(savedExpenses)
    : [];
});
const [filter, setFilter] = useState("All");
const [search, setSearch] = useState("");
useEffect(() => {
  localStorage.setItem(
    "expenses",
    JSON.stringify(expenses)
  );
}, [expenses]);

  const addExpense = (expense) => {
  setExpenses((prevExpenses) => [
    ...prevExpenses,
    expense
  ]);
};

  const deleteExpense = (id) => {
  setExpenses((prevExpenses) =>
    prevExpenses.filter(
      (expense) => expense.id !== id
    )
  );
};

  const filteredExpenses = expenses.filter((expense) => {

  const categoryMatch =
    filter === "All" ||
    expense.category === filter;

  const searchMatch =
    expense.title
      .toLowerCase()
      .includes(search.toLowerCase());

  return categoryMatch && searchMatch;

});

       const totalExpense = filteredExpenses.reduce(
  (total, expense) =>
    total + Number(expense.amount),
  0
);

  return (
    <div className="container">

      <h1>Expense Tracker</h1>

      <ExpenseForm addExpense={addExpense} />

      <h2>Total: ₹{totalExpense}</h2>
      <ExpenseChart expenses={filteredExpenses} />
      <input
  type="text"
  placeholder="Search expenses..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
      <select
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
>
  <option value="All">All Categories</option>
  <option value="Food">Food</option>
  <option value="Travel">Travel</option>
  <option value="Shopping">Shopping</option>
  <option value="Bills">Bills</option>
  <option value="Entertainment">Entertainment</option>
</select>

      {filteredExpenses.map((expense) => (
        <div
  key={expense.id}
  className="expense-card"
>

          {expense.title} - ₹{expense.amount} - {expense.category}

          <button
            onClick={() => deleteExpense(expense.id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default App;