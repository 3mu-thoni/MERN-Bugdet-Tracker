export default function FilterBar({ filters, onChange }) {
  return (
    <div style={styles.bar}>
      <input
        style={styles.input}
        placeholder="Search transactions..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />
      <select
        style={styles.input}
        value={filters.type}
        onChange={(e) => onChange({ ...filters, type: e.target.value })}
      >
        <option value="">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select
        style={styles.input}
        value={filters.category}
        onChange={(e) => onChange({ ...filters, category: e.target.value })}
      >
        <option value="">All categories</option>
        {['Salary','Housing','Food','Transport','Utilities','Healthcare','Entertainment','Other'].map(c => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <input
        style={styles.input}
        type="date"
        value={filters.from}
        onChange={(e) => onChange({ ...filters, from: e.target.value })}
      />
      <input
        style={styles.input}
        type="date"
        value={filters.to}
        onChange={(e) => onChange({ ...filters, to: e.target.value })}
      />
      <button
        style={styles.clearBtn}
        onClick={() => onChange({ search: '', type: '', category: '', from: '', to: '' })}
      >
        Clear
      </button>
    </div>
  );
}

const styles = {
  bar: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1rem' },
  input: { padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '13px', flex: '1', minWidth: '130px' },
  clearBtn: { padding: '8px 14px', background: '#f3f4f6', border: 'none', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', color: '#555' }
};