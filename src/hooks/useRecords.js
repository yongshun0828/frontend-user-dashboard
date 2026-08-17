import { useState, useEffect, useCallback } from 'react'
import { recordsApi } from '../services/api'

export function useRecords() {
  const [records,  setRecords]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)
  const [search,   setSearch]   = useState('')
  const [page,     setPage]     = useState(1)
  const [pageInfo, setPageInfo] = useState({ count: 0, next: null, previous: null })

  const fetchRecords = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = { page }
      if (search.trim()) params.search = search.trim()
      const { data } = await recordsApi.list(params)
      setRecords(data.results ?? data)
      setPageInfo({ count: data.count ?? 0, next: data.next, previous: data.previous })
    } catch (e) {
      setError('Could not load records. Is the Django server running?')
    } finally {
      setLoading(false)
    }
  }, [search, page])

  useEffect(() => { fetchRecords() }, [fetchRecords])

  const createRecord = async (formData) => {
    const { data } = await recordsApi.create(formData)
    await fetchRecords()
    return data
  }

  const updateRecord = async (id, formData) => {
    const { data } = await recordsApi.update(id, formData)
    await fetchRecords()
    return data
  }

  const deleteRecord = async (id) => {
    await recordsApi.remove(id)
    await fetchRecords()
  }

  return {
    records, loading, error,
    search, setSearch,
    page, setPage, pageInfo,
    createRecord, updateRecord, deleteRecord,
    refresh: fetchRecords,
  }
}
