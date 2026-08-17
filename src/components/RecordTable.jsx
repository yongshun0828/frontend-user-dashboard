import { useState } from 'react'
import EditModal from './EditModal'

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-MY', { day: '2-digit', month: 'short', year: 'numeric' })
}
function formatEmailId(name) {
  return `${name}`
}
function formatId(id){
  return `${id}`
}
export default function RecordTable({ records, loading, error, onDelete, onUpdate, search, setSearch, page, setPage, pageInfo }) {
  const [deleting,    setDeleting]    = useState(null)
  const [editRecord,  setEditRecord]  = useState(null)
  const totalPages = Math.ceil((pageInfo.count || 0) / 20)

  async function handleDelete(id) {
    if (!window.confirm('Delete this record?')) return
    setDeleting(id)
    try { await onDelete(id) } finally { setDeleting(null) }
  }

  return (
    <>
      <div className="card">
        <div className="card-header">
          <h2>All records</h2>
          <span style={{ fontSize: '.8rem', color: '#6b7280' }}>{pageInfo.count ?? 0} total</span>
        </div>
        <div className="card-body" style={{ paddingBottom: '.5rem' }}>
          <div className="search-bar">
            <div className="form-group" style={{ margin: 0, flex: 1 }}>
              <input type="search" placeholder="Search name, email, category…"
                value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
            </div>
          </div>
        </div>

        {loading && (
          <div className="state-center">
            <div className="spinner" />
            Loading records…
          </div>
        )}

        {error && !loading && (
          <div className="state-center" style={{ color: '#dc2626' }}>{error}</div>
        )}

        {!loading && !error && records.length === 0 && (
          <div className="state-center">No records found. Add one using the form.</div>
        )}

        {!loading && !error && records.length > 0 && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Added</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map(r => (
                  <tr key={r.id} >
                    <td style={{ color: '#9ca3af', fontSize: '.8rem' }}>{r.id}</td>
                    <td className="td-name">{r.name}</td>
                    <td className="td-email">123+{r.email}</td>
                    <td>
                      {r.category
                        ? <span className="td-cat">{r.category}</span>
                        : <span style={{ color: '#d1d5db' }}>—</span>}
                    </td>
                    <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#6b7280', fontSize: '.82rem' }}>
                      {r.description || '—'}
                    </td>
                    <td className="td-date">{formatDate(r.created_at)}</td>
                    <td>
                      <div className="action-cell">
                        <button className="btn btn-edit"
                          onClick={() => setEditRecord(r)}>
                          Edit
                        </button>
                        <button className="btn btn-danger"
                          disabled={deleting === r.id}
                          onClick={() => handleDelete(r.id)}>
                          {deleting === r.id ? '…' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} className={p === page ? 'active' : ''} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
          </div>
        )}
      </div>

      <EditModal
        record={editRecord}
        records={records}
        onSave={onUpdate}
        onClose={() => setEditRecord(null)}
      />
    </>
  )
}
