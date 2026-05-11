import { useState, useEffect } from 'react';
import api from '../utils/api';
import Summary from '../components/Summary';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import Navbar from '../components/Navbar';
import Spinner from '../components/Spinner';
import MonthlyChart from '../components/MonthlyChart';
import CategoryChart from '../components/CategoryChart';
import SpendingTrends from '../components/SpendingTrends';
import BudgetGoals from '../components/BudgetGoals';
import FilterBar from '../components/FilterBar';
import { exportToCSV } from '../utils/exportCSV';

const ITEMS_PER_PAGE = 10;

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [filters, setFilters] = useState({ search: '', type: '', category: '', from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const { data } = await api.get('/transactions');
      setTransactions(data);
    } catch (err) {
      console.error('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = (newTransaction) => {
    setTransactions([newTransaction, ...transactions]);
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter(t => t._id !== id));
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setActiveTab('transactions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put(`/transactions/${editingTransaction._id}`, {
        ...editingTransaction,
        amount: Number(editingTransaction.amount)
      });
      setTransactions(transactions.map(t => t._id === data._id ? data : t));
      setEditingTransaction(null);
    } catch (err) {
      alert('Failed to update transaction');
    }
  };

  // Apply filters
  const filteredTransactions = transactions.filter(t => {
    const matchSearch = t.description.toLowerCase().includes(filters.search.toLowerCase());
    const matchType = filters.type ? t.type === filters.type : true;
    const matchCategory = filters.category ? t.category === filters.category : true;
    const matchFrom = filters.from ? new Date(t.date) >= new Date(filters.from) : true;
    const matchTo = filters.to ? new Date(t.date) <= new Date(filters.to) : true;
    return matchSearch && matchType && matchCategory && matchFrom && matchTo;
  });

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  if (loading) return <Spinner />;

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>

        {/* Tabs */}
        <div style={styles.tabs}>
          {['overview', 'transactions', 'goals'].map(tab => (
            <button
              key={tab}
              style={{ ...styles.tab, ...(activeTab === tab ? styles.activeTab : {}) }}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <Summary transactions={transactions} />

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            <SpendingTrends transactions={transactions} />
            <div style={styles.chartGrid}>
              <MonthlyChart transactions={transactions} />
              <CategoryChart transactions={transactions} />
            </div>
          </>
        )}

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <>
            {editingTransaction ? (
              <div style={styles.editCard}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '1rem' }}>Edit Transaction</h3>
                <form onSubmit={handleUpdate}>
                  <div style={styles.row}>
                    <input
                      style={styles.input}
                      placeholder="Description"
                      value={editingTransaction.description}
                      onChange={(e) => setEditingTransaction({ ...editingTransaction, description: e.target.value })}
                      required
                    />
                    <input
                      style={styles.input}
                      type="number"
                      placeholder="Amount"
                      value={editingTransaction.amount}
                      onChange={(e) => setEditingTransaction({ ...editingTransaction, amount: e.target.value })}
                      required
                    />
                    <select
                      style={styles.input}
                      value={editingTransaction.type}
                      onChange={(e) => setEditingTransaction({ ...editingTransaction, type: e.target.value })}
                    >
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={styles.saveBtn} type="submit">Save Changes</button>
                    <button style={styles.cancelBtn} type="button" onClick={() => setEditingTransaction(null)}>Cancel</button>
                  </div>
                </form>
              </div>
            ) : (
              <TransactionForm onAdd={handleAdd} />
            )}

            <div style={styles.listHeader}>
              <FilterBar filters={filters} onChange={(f) => { setFilters(f); setCurrentPage(1); }} />
              <button style={styles.exportBtn} onClick={() => exportToCSV(filteredTransactions)}>
                Export CSV
              </button>
            </div>

            <TransactionList
              transactions={paginatedTransactions}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={styles.pagination}>
                <button
                  style={styles.pageBtn}
                  onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                >
                  ← Prev
                </button>
                <span style={styles.pageInfo}>Page {currentPage} of {totalPages}</span>
                <button
                  style={styles.pageBtn}
                  onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}

        {/* Goals Tab */}
        {activeTab === 'goals' && (
          <BudgetGoals transactions={transactions} />
        )}

      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#f5f5f5' },
  container: { maxWidth: '1000px', margin: '0 auto', padding: '2rem 1rem' },
  tabs: { display: 'flex', gap: '8px', marginBottom: '1.5rem' },
  tab: { padding: '8px 20px', border: 'none', borderRadius: '8px', background: '#fff', color: '#666', fontSize: '14px', fontWeight: '500', cursor: 'pointer', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' },
  activeTab: { background: '#2563eb', color: '#fff' },
  chartGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '16px' },
  editCard: { background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '1.5rem', border: '2px solid #2563eb' },
  row: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '12px' },
  input: { padding: '9px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' },
  saveBtn: { padding: '9px 20px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' },
  cancelBtn: { padding: '9px 20px', background: '#f5f5f5', color: '#444', border: 'none', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' },
  listHeader: { display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '0' },
  exportBtn: { padding: '8px 16px', background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0', borderRadius: '8px', fontSize: '13px', fontWeight: '500', cursor: 'pointer', alignSelf: 'flex-end' },
  pagination: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '1.5rem' },
  pageBtn: { padding: '8px 16px', background: '#fff', border: '1px solid #ddd', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' },
  pageInfo: { fontSize: '13px', color: '#666' }
};