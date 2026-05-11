import { useState } from 'react';
import api from '../utils/api';

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState({
    description: '', amount: '', type: 'expense', category: 'Other', date: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/transactions', {
        ...form,
        amount: Number(form.amount)
      });
      onAdd(data);
      setForm({ description: '', amount: '', type: 'expense', category: 'Other', date: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add transaction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Add Transaction</h3>
      {error && <div style={styles.error}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Description</label>
            <input
              style={styles.input}
              placeholder="e.g. Salary, Rent..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Amount (KSh)</label>
            <input
              style={styles.input}
              type="number"
              placeholder="0"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
            />
          </div>
        </div>
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Type</label>
            <select style={styles.input} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Category</label>
            <select style={styles.input} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option>Salary</option>
              <option>Housing</option>
              <option>Food</option>
              <option>Transport</option>
              <option>Utilities</option>
              <option>Healthcare</option>
              <option>Entertainment</option>
              <option>Other</option>
            </select>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Date</label>
            <input
              style={styles.input}
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>
        </div>
        <button style={styles.button} type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Transaction'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  card: { background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '1.5rem' },
  title: { fontSize: '16px', fontWeight: '600', marginBottom: '1rem' },
  error: { background: '#fff0f0', color: '#cc0000', padding: '10px', borderRadius: '8px', marginBottom: '1rem', fontSize: '14px' },
  row: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '12px' },
  field: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: '12px', fontWeight: '500', marginBottom: '4px', color: '#444' },
  input: { padding: '9px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', outline: 'none' },
  button: { padding: '10px 24px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }
};