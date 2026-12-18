import { useState } from 'react'
import ConfirmDialog from './ConfirmDialog'
import { formatMoney, formatDate, formatCategory } from './format'

const TYPE_FILTERS = [
  ["all", "All"],
  ["income", "Income"],
  ["expense", "Expenses"],
];

function TransactionList({ transactions, categories, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [pendingDelete, setPendingDelete] = useState(null);

  let filteredTransactions = transactions;
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  }
  if (filterCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
  }
  // Newest first; IDs break ties between entries added on the same day.
  filteredTransactions = [...filteredTransactions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id
  );

  const clearFilters = () => {
    setFilterType("all");
    setFilterCategory("all");
  };

  return (
    <section className="panel transactions" aria-labelledby="transactions-heading">
      <div className="panel-header">
        <h2 id="transactions-heading">Transactions</h2>
        <div className="filters">
          <div className="segmented" role="group" aria-label="Filter by type">
            {TYPE_FILTERS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filterType === value}
                onClick={() => setFilterType(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="visually-hidden" htmlFor="filter-category">Filter by category</label>
          <select
            id="filter-category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{formatCategory(cat)}</option>
            ))}
          </select>
        </div>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-state">No transactions yet. Add your first one above.</p>
      ) : filteredTransactions.length === 0 ? (
        <div className="empty-state">
          <p>No transactions match these filters.</p>
          <button type="button" className="btn-link" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        <table className="tx-table">
          <thead>
            <tr>
              <th className="col-date">Date</th>
              <th className="col-description">Description</th>
              <th className="col-category">Category</th>
              <th className="col-amount">Amount</th>
              <th className="col-actions"><span className="visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map(t => (
              <tr key={t.id}>
                <td className="col-date">{formatDate(t.date)}</td>
                <td className="col-description">{t.description}</td>
                <td className="col-category">
                  <span className="category-tag" data-category={t.category}>
                    {formatCategory(t.category)}
                  </span>
                </td>
                <td className={`col-amount ${t.type === "income" ? "amount-income" : "amount-expense"}`}>
                  {t.type === "income" ? "+" : "−"}{formatMoney(t.amount)}
                </td>
                <td className="col-actions">
                  <button
                    type="button"
                    className="delete-btn"
                    aria-label={`Delete ${t.description}`}
                    onClick={() => setPendingDelete(t)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete transaction?"
        message={pendingDelete && `"${pendingDelete.description}" will be permanently removed.`}
        confirmLabel="Delete"
        variant="danger"
        onConfirm={() => {
          onDelete(pendingDelete.id);
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </section>
  );
}

export default TransactionList
