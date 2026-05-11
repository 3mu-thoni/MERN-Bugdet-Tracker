import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { format, parseISO, startOfMonth } from 'date-fns';

export default function MonthlyChart({ transactions }) {
  // Group transactions by month
  const monthlyData = transactions.reduce((acc, t) => {
    const month = format(startOfMonth(new Date(t.date)), 'MMM yyyy');
    if (!acc[month]) acc[month] = { month, income: 0, expenses: 0 };
    if (t.type === 'income') acc[month].income += t.amount;
    else acc[month].expenses += t.amount;
    return acc;
  }, {});

  const data = Object.values(monthlyData).slice(-6); // last 6 months

  if (data.length === 0) {
    return (
      <div style={styles.card}>
        <h3 style={styles.title}>Monthly Overview</h3>
        <p style={styles.empty}>No data yet. Add transactions to see your chart.</p>
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Monthly Overview</h3>
      <p style={styles.subtitle}>Income vs Expenses — last 6 months</p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
          <Tooltip formatter={(value) => `KSh ${value.toLocaleString()}`} />
          <Legend />
          <Bar dataKey="income" name="Income" fill="#16a34a" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" name="Expenses" fill="#dc2626" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const styles = {
  card: { background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '1.5rem' },
  title: { fontSize: '16px', fontWeight: '600', marginBottom: '4px' },
  subtitle: { fontSize: '13px', color: '#888', marginBottom: '1rem' },
  empty: { textAlign: 'center', color: '#888', fontSize: '14px', padding: '2rem 0' }
};