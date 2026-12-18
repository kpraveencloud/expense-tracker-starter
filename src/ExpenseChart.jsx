import { BarChart, Bar, Rectangle, XAxis, YAxis, Tooltip } from 'recharts'

const COLORS = ["#c62828", "#1565c0", "#2e7d32", "#f9a825", "#6a1b9a", "#00838f", "#ef6c00"];

// Recharts 3 deprecates <Cell>; per-bar colors go through the Bar's shape prop instead.
const ColoredBar = (props) => <Rectangle {...props} fill={COLORS[props.index % COLORS.length]} />;

function ExpenseChart({ transactions }) {
  const totals = {};
  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });
  const data = Object.entries(totals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="expense-chart">
      <h2>Expenses by Category</h2>
      {data.length === 0 ? (
        <p className="empty-chart">No expenses yet.</p>
      ) : (
        <BarChart responsive data={data} style={{ width: '100%', height: '300px' }}>
          <XAxis dataKey="name" />
          <YAxis tickFormatter={(value) => `$${value}`} />
          <Tooltip formatter={(value) => [`$${value}`, "Spent"]} cursor={{ fill: "#f5f5f5" }} />
          <Bar dataKey="value" shape={ColoredBar} />
        </BarChart>
      )}
    </div>
  );
}

export default ExpenseChart
