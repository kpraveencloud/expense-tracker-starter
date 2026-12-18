import { formatMoney } from './format'

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="summary">
      <p className="summary-headline" aria-live="polite">
        {balance >= 0
          ? `You have ${formatMoney(balance)} left`
          : `You're ${formatMoney(-balance)} over`}
      </p>
      <p className="summary-detail">
        <strong className="income-figure">{formatMoney(totalIncome)}</strong> came in
        and <strong>{formatMoney(totalExpenses)}</strong> went out.
      </p>
    </div>
  );
}

export default Summary
