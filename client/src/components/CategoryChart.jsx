import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#2563eb', '#16a34a', '#dc2626', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

export default function CategoryChart({ transactions }) {
  const expenses = transactions.filter(t => t.type === 'expense');

  const categoryData = expenses.reduce((acc, t) => {
    if (!acc[t.category]) acc[t.category] = { name: t.category, value: 0 };
    acc[t.category].value += t.amount;
    return acc;
  }, {});

  const data = Object.values(categoryData).sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    return (
      <div style={styles.card}>
        <h3 style={styles.title}>Spending by Category</h3>
        <p style={styles.empty}>No expense data yet.</p>
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Spending by Category</h3>
      <p style={styles.subtitle}>Where your money is going</p>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `KSh ${value.toLocaleString()}`} />
          <Legend />
        </PieChart>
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