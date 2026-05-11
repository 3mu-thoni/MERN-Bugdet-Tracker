import { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import api from '../utils/api';

const CATEGORIES = ['Housing', 'Food', 'Transport', 'Utilities', 'Healthcare', 'Entertainment', 'Other'];

export default function BudgetGoals({ transactions }) {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({ category: 'Food', limit: '' });
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const currentMonth = format(new Date(), 'yyyy-MM');

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const { data } = await api.get('/goals');
      setGoals(data);
    } catch (err) {
      console.error('Failed to fetch goals');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/goals', {
        ...form,
        limit: Number(form.limit),
        month: currentMonth
      });
      setGoals(prev => {
        const exists = prev.find(g => g._id === data._id);
        return exists ? prev.map(g => g._id === data._id ? data : g) : [...prev, data];
      });
      setForm({ category: 'Food', limit: '' });
      setShowForm(false);
    } catch (err) {
      alert('Failed to save goal');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/goals/${id}`);
      setGoals(goals.filter(g => g._id !== id));
    } catch (err) {
      alert('Failed to delete goal');
    }
  };

  // Calculate spending per category for current month
  const getSpent = (category) => {
    const start = startOfMonth(new Date());
    const end = endOfMonth(new Date());
    return transactions
      .filter(t =>
        t.type === 'expense' &&
        t.category === category &&
        isWithinInterval(new Date(t.date), { start, end })
      )
      .reduce((acc, t) => acc + t.amount, 0);
  };

  const currentGoals = goals.filter(g => g.month === currentMonth);

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div>
          <h3 style={styles.title}>Budget Goals</h3>
          <p style={styles.subtitle}>{format(new Date(), 'MMMM yyyy')}</p>
        </div>
        <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Goal'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.form}>
          <select
            style={styles.input}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <input
            style={styles.input}
            type="number"
            placeholder="Monthly limit (KSh)"
            value={form.limit}
            onChange={(e) => setForm({ ...form, limit: e.target.value })}
            required
          />
          <button style={styles.saveBtn} type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Goal'}
          </button>
        </form>
      )}

      {currentGoals.length === 0 ? (
        <p style={styles.empty}>No goals set for this month. Add one above!</p>
      ) : (
        currentGoals.map(goal => {
          const spent = getSpent(goal.category);
          const percent = Math.min((spent / goal.limit) * 100, 100);
          const isOver = spent > goal.limit;
          const isWarning = percent >= 80 && !isOver;

          return (
            <div key={goal._id} style={styles.goalRow}>
              <div style={styles.goalTop}>
                <span style={styles.goalCategory}>{goal.category}</span>
                <div style={styles.goalRight}>
                  <span style={{
                    ...styles.goalStatus,
                    background: isOver ? '#fee2e2' : isWarning ? '#fef9c3' : '#dcfce7',
                    color: isOver ? '#dc2626' : isWarning ? '#ca8a04' : '#16a34a'
                  }}>
                    {isOver ? 'Over budget!' : isWarning ? 'Almost there' : 'On track'}
                  </span>
                  <button style={styles.deleteBtn} onClick={() => handleDelete(goal._id)}>×</button>
                </div>
              </div>
              <div style={styles.barTrack}>
                <div style={{
                  ...styles.barFill,
                  width: `${percent}%`,
                  background: isOver ? '#dc2626' : isWarning ? '#f59e0b' : '#16a34a'
                }} />
              </div>
              <div style={styles.goalAmounts}>
                <span style={styles.spent}>KSh {spent.toLocaleString()} spent</span>
                <span style={styles.limit}>Limit: KSh {goal.limit.toLocaleString()}</span>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

const styles = {
  card: { background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '1.5rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' },
  title: { fontSize: '16px', fontWeight: '600', marginBottom: '2px' },
  subtitle: { fontSize: '13px', color: '#888' },
  addBtn: { padding: '7px 14px', background: '#eff6ff', color: '#2563eb', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '500', cursor: 'pointer' },
  form: { display: 'flex', gap: '8px', marginBottom: '1rem', flexWrap: 'wrap' },
  input: { padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '13px', flex: 1, minWidth: '120px' },
  saveBtn: { padding: '8px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', cursor: 'pointer' },
  empty: { textAlign: 'center', color: '#888', fontSize: '14px', padding: '1.5rem 0' },
  goalRow: { marginBottom: '1rem' },
  goalTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' },
  goalCategory: { fontSize: '14px', fontWeight: '500' },
  goalRight: { display: 'flex', alignItems: 'center', gap: '8px' },
  goalStatus: { fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '99px' },
  deleteBtn: { background: 'none', border: 'none', color: '#aaa', fontSize: '18px', cursor: 'pointer', lineHeight: 1 },
  barTrack: { height: '8px', background: '#f3f4f6', borderRadius: '99px', overflow: 'hidden', marginBottom: '4px' },
  barFill: { height: '100%', borderRadius: '99px', transition: 'width 0.4s ease' },
  goalAmounts: { display: 'flex', justifyContent: 'space-between' },
  spent: { fontSize: '12px', color: '#555' },
  limit: { fontSize: '12px', color: '#aaa' }
};