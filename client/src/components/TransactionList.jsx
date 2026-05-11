import api from '../utils/api';

export default function TransactionList({ transactions, onDelete, onEdit }) {
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      onDelete(id);
    } catch (err) {
      alert('Failed to delete transaction');
    }
  };

  if (transactions.length === 0) {
    return (
      <div style={styles.empty}>
        No transactions yet. Add one above!
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Transactions</h3>
      {transactions.map((t) => (
        <div key={t._id} style={styles.row}>
          <div style={styles.left}>
            <span style={styles.desc}>{t.description}</span>
            <span style={styles.meta}>{t.category} · {new Date(t.date).toLocaleDateString()}</span>
          </div>
          <div style={styles.right}>
            <span style={{ ...styles.amount, color: t.type === 'income' ? '#16a34a' : '#dc2626' }}>
              {t.type === 'income' ? '+' : '-'} KSh {t.amount.toLocaleString()}
            </span>
            <div style={styles.actions}>
              <button style={styles.editBtn} onClick={() => onEdit(t)}>Edit</button>
              <button style={styles.deleteBtn} onClick={() => handleDelete(t._id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: { background: '#fff', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden' },
  title: { fontSize: '16px', fontWeight: '600', padding: '1.25rem 1.5rem', borderBottom: '1px solid #f0f0f0' },
  row: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 1.5rem', borderBottom: '1px solid #f9f9f9' },
  left: { display: 'flex', flexDirection: 'column', gap: '3px' },
  desc: { fontSize: '14px', fontWeight: '500' },
  meta: { fontSize: '12px', color: '#888' },
  right: { display: 'flex', alignItems: 'center', gap: '12px' },
  amount: { fontSize: '15px', fontWeight: '600' },
  actions: { display: 'flex', gap: '6px' },
  editBtn: { padding: '4px 10px', fontSize: '12px', background: '#f0f4ff', color: '#2563eb', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  deleteBtn: { padding: '4px 10px', fontSize: '12px', background: '#fff0f0', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  empty: { textAlign: 'center', padding: '3rem', color: '#888', fontSize: '14px' }
};