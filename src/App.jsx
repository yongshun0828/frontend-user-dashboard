import { useRecords }              from './hooks/useRecords'
import { useToast, ToastContainer } from './components/Toast'
import RecordForm                  from './components/RecordForm'
import RecordTable                 from './components/RecordTable'

export default function App() {
  const {
    records, loading, error,
    search, setSearch,
    page, setPage, pageInfo,
    createRecord, updateRecord, deleteRecord,
  } = useRecords()

  const { toasts, show } = useToast()

  async function handleCreate(formData) {
    await createRecord(formData)
    show('Record saved to MySQL database ✓')
  }

  async function handleUpdate(id, formData) {
    await updateRecord(id, formData)
    show('Record updated successfully ✓')
  }

  async function handleDelete(id) {
    await deleteRecord(id)
    show('Record deleted', 'error')
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h1>Records Manager</h1>
        {/* <span className="navbar-badge">React + Django + MySQL</span> */}
      </nav>

      <main className="main">
        <div className="layout">
          <div className="card">
            <div className="card-header">
              <h2>Add new record</h2>
            </div>
            <div className="card-body">
              <RecordForm onSubmit={handleCreate} records={records} />
            </div>
          </div>

          <RecordTable
            records={records}
            loading={loading}
            error={error}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
            search={search}
            setSearch={setSearch}
            page={page}
            setPage={setPage}
            pageInfo={pageInfo}
          />
        </div>
      </main>

      <ToastContainer toasts={toasts} />
    </div>
  )
}
