import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart({ expenses }) {

  const categories = {};

  expenses.forEach((expense) => {
    categories[expense.category] =
      (categories[expense.category] || 0) +
      Number(expense.amount);
  });

  const data = {
    labels: Object.keys(categories),

    datasets: [
      {
        label: "Expenses",
        data: Object.values(categories),

        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40"
        ],

        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        position: "right"
      }
    }
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "20px auto"
      }}
    >
      <h3
        style={{
          textAlign: "center"
        }}
      >
        Expense Breakdown
      </h3>

      <Doughnut
        data={data}
        options={options}
      />
    </div>
  );
}

export default ExpenseChart;