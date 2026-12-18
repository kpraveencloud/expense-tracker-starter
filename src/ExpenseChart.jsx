import { formatMoney, formatCategory } from './format'

// One envelope per spending category. Each fills with the share of total income
// spent in it (or share of total spending when there's no income yet).
function ExpenseChart({ transactions, categories }) {
  const totals = {};
  let income = 0;
  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  const spent = Object.values(totals).reduce((sum, value) => sum + value, 0);
  const base = income > 0 ? income : spent;

  // Salary only gets an envelope if something was actually spent from it.
  const envelopes = categories
    .filter(name => name !== "salary" || totals[name])
    .map(name => {
      const value = totals[name] || 0;
      const percent = base > 0 ? Math.min((value / base) * 100, 100) : 0;
      return { name, value, percent };
    })
    .sort((a, b) => b.value - a.value);

  const describeShare = ({ value, percent }) => {
    if (value === 0) return "Nothing spent yet";
    const rounded = percent < 1 ? "Under 1%" : `${Math.round(percent)}%`;
    return `${rounded} of ${income > 0 ? "income" : "spending"}`;
  };

  return (
    <section className="envelopes-section" aria-labelledby="envelopes-heading">
      <h2 id="envelopes-heading">Envelopes</h2>
      <p className="section-intro">
        Each envelope fills with the share of your income spent in that category.
      </p>
      <ul className="envelopes">
        {envelopes.map((envelope, index) => (
          <li key={envelope.name} className="envelope" data-category={envelope.name}>
            <div className="envelope-body" aria-hidden="true">
              <div
                className="envelope-fill"
                style={{
                  height: envelope.value > 0 ? `max(4px, ${envelope.percent}%)` : 0,
                  "--i": index,
                }}
              />
              <svg className="envelope-flap" viewBox="0 0 100 100" preserveAspectRatio="none">
                <polyline points="0,0 50,58 100,0" />
              </svg>
            </div>
            <div className="envelope-caption">
              <span className="envelope-name">{formatCategory(envelope.name)}</span>
              <span className="envelope-amount">{formatMoney(envelope.value)}</span>
            </div>
            <p className="envelope-share">{describeShare(envelope)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ExpenseChart
