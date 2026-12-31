import { useEffect, useState } from 'react'
import { adminApi } from '../services/api'
import { useToast } from '../context/ToastContext'
import ConfirmDialog from '../components/ConfirmDialog'

export default function Categories() {
  const toast = useToast()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ name: '', description: '' })
  const [editing, setEditing] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)

  async function load() {
    const res = await adminApi.getCategories()
    setCategories(res.data.data || [])
  }

  useEffect(() => {
    load().catch((error) => toast.push(error.message, 'error'))
  }, [toast])

  async function onSubmit(event) {
    event.preventDefault()
    try {
      if (editing) {
        await adminApi.updateCategory(editing.id, form)
        toast.push('Category updated')
      } else {
        await adminApi.createCategory(form)
        toast.push('Category created')
      }
      setForm({ name: '', description: '' })
      setEditing(null)
      await load()
    } catch (error) {
      toast.push(error.message, 'error')
    }
  }

  async function confirmDelete() {
    try {
      await adminApi.deleteCategory(pendingDelete.id)
      toast.push('Category deleted')
      setPendingDelete(null)
      await load()
    } catch (error) {
      toast.push(error.message, 'error')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy">Categories</h1>
      <form onSubmit={onSubmit} className="mt-5 grid gap-3 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-[1fr_1fr_auto]">
        <input required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Category name" className="rounded-xl border border-slate-200 px-3 py-2" />
        <input value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} placeholder="Description" className="rounded-xl border border-slate-200 px-3 py-2" />
        <button className="rounded-xl bg-orange px-4 py-2 text-sm font-bold text-white">{editing ? 'Update' : 'Add'}</button>
      </form>
      <div className="mt-5 overflow-hidden rounded-2xl bg-white shadow-sm">
        {categories.map((category) => (
          <div key={category.id} className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div>
              <p className="font-semibold text-navy">{category.name}</p>
              <p className="text-xs text-slate-500">{category.description}</p>
            </div>
            <div className="flex gap-3 text-sm font-semibold">
              <button type="button" onClick={() => { setEditing(category); setForm({ name: category.name, description: category.description || '' }) }}>Edit</button>
              <button type="button" className="text-red-600" onClick={() => setPendingDelete(category)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete category?"
        message="Categories assigned to products cannot be deleted."
        confirmLabel="Delete"
        danger
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
