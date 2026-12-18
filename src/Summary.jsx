import { categoryColor, categoryLabel, formatMoney } from './format'

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const spentByCategory = {};
  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      spentByCategory[t.category] = (spentByCategory[t.category] || 0) + t.amount;
    });
  const segments = Object.entries(spentByCategory)
    .map(([category, value]) => ({ category, value }))
    .sort((a, b) => b.value - a.value);

  // The strip spans whichever is larger, so overspending still fits.
  const scale = Math.max(totalIncome, totalExpenses);
  const pct = (value) => `${(value / scale) * 100}%`;

  if (transactions.length === 0) {
    return (
      <section className="summary">
        <p className="summary-sentence">Nothing logged yet. Add a transaction to see where your money goes.</p>
      </section>
    );
  }

  return (
    <section className="summary" aria-label="Summary">
      <p className="summary-sentence">
        <span className="figure figure-in">{formatMoney(totalIncome)}</span> came in,{" "}
        <span className="figure figure-out">{formatMoney(totalExpenses)}</span> went out,{" "}
        {balance >= 0 ? (
          <>and <span className="figure figure-left">{formatMoney(balance)}</span> is left.</>
        ) : (
          <>so you're <span className="figure figure-out">{formatMoney(-balance)}</span> over.</>
        )}
      </p>

      {scale > 0 && (
        <div
          className="flow-strip"
          role="img"
          aria-label={`Spending by category: ${segments
            .map(s => `${categoryLabel(s.category)} ${formatMoney(s.value)}`)
            .join(", ")}`}
        >
          {segments.map(s => (
            <span
              key={s.category}
              className="flow-segment"
              style={{ width: pct(s.value), background: categoryColor(s.category) }}
              title={`${categoryLabel(s.category)}: ${formatMoney(s.value)}`}
            />
          ))}
          {balance > 0 && (
            <span className="flow-segment flow-left" style={{ width: pct(balance) }} title={`Left: ${formatMoney(balance)}`} />
          )}
        </div>
      )}
    </section>
  );
}

export default Summary
