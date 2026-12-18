import { BarChart, Bar, Rectangle, XAxis, YAxis, Tooltip, LabelList } from 'recharts'
import { categoryColor, categoryLabel, formatMoney } from './format'

// Recharts 3 deprecates <Cell>; per-bar colors go through the Bar's shape prop instead.
const ColoredBar = (props) => <Rectangle {...props} fill={categoryColor(props.payload.name)} />;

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
    <section className="expense-chart">
      <h2>Where it went</h2>
      {data.length === 0 ? (
        <p className="empty-note">Expenses you add will show up here, grouped by category.</p>
      ) : (
        <BarChart
          responsive
          layout="vertical"
          data={data}
          margin={{ top: 0, right: 64, bottom: 0, left: 0 }}
          barCategoryGap={8}
          style={{ width: '100%', height: `${data.length * 40}px` }}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            width="auto"
            tickFormatter={categoryLabel}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#5E6B70", fontSize: 13 }}
          />
          <Tooltip
            formatter={(value) => [formatMoney(value), "Spent"]}
            labelFormatter={categoryLabel}
            cursor={{ fill: "#E6ECE8" }}
          />
          <Bar dataKey="value" shape={ColoredBar} radius={[0, 4, 4, 0]}>
            <LabelList dataKey="value" position="right" formatter={formatMoney} fill="#1B2A2F" fontSize={13} />
          </Bar>
        </BarChart>
      )}
    </section>
  );
}

export default ExpenseChart
