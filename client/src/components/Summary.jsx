export default function Summary({ transactions }) {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  const fmt = (n) => `KSh ${n.toLocaleString()}`;

  return (
    <div style={styles.grid}>
      <div style={styles.card}>
        <p style={styles.label}>Total Income</p>
        <p style={{ ...styles.value, color: '#16a34a' }}>{fmt(income)}</p>
      </div>
      <div style={styles.card}>
        <p style={styles.label}>Total Expenses</p>
        <p style={{ ...styles.value, color: '#dc2626' }}>{fmt(expenses)}</p>
      </div>
      <div style={styles.card}>
        <p style={styles.label}>Balance</p>
        <p style={{ ...styles.value, color: balance >= 0 ? '#2563eb' : '#dc2626' }}>{fmt(balance)}</p>
      </div>
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '1.5rem' },
  card: { background: '#fff', padding: '1.25rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  label: { fontSize: '13px', color: '#666', marginBottom: '6px' },
  value: { fontSize: '22px', fontWeight: '600' }
};