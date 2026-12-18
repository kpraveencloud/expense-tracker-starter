import { useState } from 'react'
import ConfirmDialog from './ConfirmDialog'
import { categoryColor, categoryLabel, formatDate, formatMoney } from './format'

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
  // Newest first; ISO dates sort correctly as strings.
  filteredTransactions = [...filteredTransactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  const clearFilters = () => {
    setFilterType("all");
    setFilterCategory("all");
  };

  return (
    <section className="transactions">
      <div className="transactions-header">
        <h2>Transactions</h2>
        <div className="filters">
          <select aria-label="Filter by type" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select aria-label="Filter by category" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{categoryLabel(cat)}</option>
            ))}
          </select>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="empty-note">
          {transactions.length === 0 ? (
            <p>No transactions yet. Use the form to add your first one.</p>
          ) : (
            <>
              <p>No transactions match these filters.</p>
              <button type="button" className="text-btn" onClick={clearFilters}>Clear filters</button>
            </>
          )}
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Description</th>
              <th scope="col">Category</th>
              <th scope="col" className="num">Amount</th>
              <th scope="col"><span className="visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map(t => (
              <tr key={t.id}>
                <td className="date-cell">{formatDate(t.date)}</td>
                <td className="description-cell">{t.description}</td>
                <td>
                  <span className="category-tag">
                    <span className="category-dot" style={{ background: categoryColor(t.category) }} />
                    {categoryLabel(t.category)}
                  </span>
                </td>
                <td className={`num ${t.type === "income" ? "amount-in" : "amount-out"}`}>
                  {t.type === "income" ? "+" : "−"}{formatMoney(t.amount)}
                </td>
                <td className="actions-cell">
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
