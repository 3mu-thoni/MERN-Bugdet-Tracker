import { startOfMonth, endOfMonth, isWithinInterval, subMonths, format } from 'date-fns';

export default function SpendingTrends({ transactions }) {
  const now = new Date();

  const getMonthStats = (date) => {
    const start = startOfMonth(date);
    const end = endOfMonth(date);
    const monthTxns = transactions.filter(t =>
      isWithinInterval(new Date(t.date), { start, end })
    );
    const income = monthTxns.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
    const expenses = monthTxns.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0);
    return { income, expenses, balance: income - expenses };
  };

  const thisMonth = getMonthStats(now);
  const lastMonth = getMonthStats(subMonths(now, 1));

  const getChange = (current, previous) => {
    if (previous === 0) return null;
    return (((current - previous) / previous) * 100).toFixed(1);
  };

  const incomeChange = getChange(thisMonth.income, lastMonth.income);
  const expenseChange = getChange(thisMonth.expenses, lastMonth.expenses);

  const fmt = (n) => `KSh ${n.toLocaleString()}`;

  const Pill = ({ value, inverse }) => {
    if (value === null) return <span style={styles.neutral}>No data</span>;
    const isPositive = inverse ? parseFloat(value) < 0 : parseFloat(value) > 0;
    return (
      <span style={{ ...styles.pill, background: isPositive ? '#dcfce7' : '#fee2e2', color: isPositive ? '#16a34a' : '#dc2626' }}>
        {parseFloat(value) > 0 ? '▲' : '▼'} {Math.abs(value)}%
      </span>
    );
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Spending Trends</h3>
      <p style={styles.subtitle}>
        {format(now, 'MMMM yyyy')} vs {format(subMonths(now, 1), 'MMMM yyyy')}
      </p>

      <div style={styles.grid}>
        <div style={styles.stat}>
          <p style={styles.label}>This month income</p>
          <p style={{ ...styles.value, color: '#16a34a' }}>{fmt(thisMonth.income)}</p>
          <div style={styles.compare}>
            <span style={styles.prev}>Last: {fmt(lastMonth.income)}</span>
            <Pill value={incomeChange} inverse={false} />
          </div>
        </div>

        <div style={styles.stat}>
          <p style={styles.label}>This month expenses</p>
          <p style={{ ...styles.value, color: '#dc2626' }}>{fmt(thisMonth.expenses)}</p>
          <div style={styles.compare}>
            <span style={styles.prev}>Last: {fmt(lastMonth.expenses)}</span>
            <Pill value={expenseChange} inverse={true} />
          </div>
        </div>

        <div style={styles.stat}>
          <p style={styles.label}>This month balance</p>
          <p style={{ ...styles.value, color: thisMonth.balance >= 0 ? '#2563eb' : '#dc2626' }}>
            {fmt(thisMonth.balance)}
          </p>
          <div style={styles.compare}>
            <span style={styles.prev}>Last: {fmt(lastMonth.balance)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '1.5rem' },
  title: { fontSize: '16px', fontWeight: '600', marginBottom: '4px' },
  subtitle: { fontSize: '13px', color: '#888', marginBottom: '1.25rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' },
  stat: { background: '#f9fafb', padding: '1rem', borderRadius: '10px' },
  label: { fontSize: '12px', color: '#888', marginBottom: '6px' },
  value: { fontSize: '20px', fontWeight: '600', marginBottom: '6px' },
  compare: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' },
  prev: { fontSize: '12px', color: '#aaa' },
  pill: { fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '99px' },
  neutral: { fontSize: '11px', color: '#aaa' }
};