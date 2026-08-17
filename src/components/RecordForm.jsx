import { useState } from 'react'

const EMPTY = { name: '', email: '', category: '', description: '' }
const CATEGORIES = ['Staff', 'Customer', 'Supplier', 'Partner', 'Other']

export default function RecordForm({ onSubmit, records = [] }) {
  const [form,    setForm]    = useState(EMPTY)
  const [errors,  setErrors]  = useState({})
  const [loading, setLoading] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim())  e.name  = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    else if (records.some(r => r.email.toLowerCase() === form.email.trim().toLowerCase())) {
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
      await onSubmit(form)
      setForm(EMPTY)
      setErrors({})
    } catch (err) {
      const data = err.response?.data
      if (data) {
        const mapped = {}
        Object.keys(data).forEach(k => { mapped[k] = Array.isArray(data[k]) ? data[k][0] : data[k] })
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

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="f-name">Full name *</label>
        <input id="f-name" type="text" value={form.name}
          placeholder="e.g. Ali Hassan"
          onChange={e => field('name', e.target.value)} />
        {errors.name && <p className="error-text"> {errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="f-email">Email address *</label>
        <input id="f-email" type="email" value={form.email}
          placeholder="e.g. ali@example.com"
          onChange={e => field('email', e.target.value)} />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="f-cat">Category</label>
        <select id="f-cat" value={form.category} onChange={e => field('category', e.target.value)}>
          <option value="">— Select category —</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="f-desc">Description</label>
        <textarea id="f-desc" value={form.description}
          placeholder="Any additional notes…"
          onChange={e => field('description', e.target.value)} />
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Saving…' : '+ Add record'}
      </button>
    </form>
  )
}
