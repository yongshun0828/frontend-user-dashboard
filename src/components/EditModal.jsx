import { useState, useEffect } from 'react'

const CATEGORIES = ['Staff', 'Customer', 'Supplier', 'Partner', 'Other']

export default function EditModal({ record, onSave, onClose, records = [] }) {
  const [form,    setForm]    = useState({ name: '', email: '', category: '', description: '' })
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (record) {
      setForm({
        name:        record.name        || '',
        email:       record.email       || '',
        category:    record.category    || '',
        description: record.description || '',
      })
      setErrors({})
    }
  }, [record])

  function validate() {
    const e = {}
    if (!form.name.trim())  e.name  = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    else if (records.some(r => r.id !== record?.id && r.email.toLowerCase() === form.email.trim().toLowerCase())) {
      e.email = 'This email is already registered'
    }
    return e
  }

  async function handleSubmit(evt) {
    evt.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    try {
      await onSave(record.id, form)
      onClose()
    } catch (err) {
      const data = err.response?.data
      if (data) {
        const mapped = {}
        Object.keys(data).forEach(k => {
          mapped[k] = Array.isArray(data[k]) ? data[k][0] : data[k]
        })
        setErrors(mapped)
      }
    } finally {
      setLoading(false)
    }
  }

  function field(key, value) {
    setForm(f => ({ ...f, [key]: value }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: '' }))
  }

  if (!record) return null

  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal">
        <div className="modal-header">
          <h2>Edit record #{record.id}</h2>
          <button className="btn-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="e-name">Full name *</label>
              <input id="e-name" type="text" value={form.name}
                onChange={e => field('name', e.target.value)} />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="e-email">Email address *</label>
              <input id="e-email" type="email" value={form.email}
                onChange={e => field('email', e.target.value)} />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="e-cat">Category</label>
              <select id="e-cat" value={form.category}
                onChange={e => field('category', e.target.value)}>
                <option value="">— Select category —</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="e-desc">Description</label>
              <textarea id="e-desc" value={form.description}
                onChange={e => field('description', e.target.value)} />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary"
              style={{ width: 'auto' }} disabled={loading}>
              {loading ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
