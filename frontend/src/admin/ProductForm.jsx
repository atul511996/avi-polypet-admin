import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { adminApi, publicApi } from '../services/api'
import { imageIdFromPath, imageUrl } from '../utils/format'
import { useToast } from '../context/ToastContext'
import Loading from '../components/Loading'
import ConfirmDialog from '../components/ConfirmDialog'

const emptyForm = {
  name: '',
  category: '',
  description: '',
  capacity: '',
  material: 'Food Grade PET',
  shape: '',
  neckSize: '',
  color: 'Transparent',
  price: '',
  mrp: '',
  rating: '4.0',
  minimumOrderQuantity: '100',
  featured: false,
  status: 'ACTIVE',
  specificationsText: '{\n  "capacity": "",\n  "material": "PET",\n  "shape": ""\n}',
}

export default function ProductForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const toast = useToast()
  const [form, setForm] = useState(emptyForm)
  const [categories, setCategories] = useState([])
  const [existingImages, setExistingImages] = useState([])
  const [files, setFiles] = useState([])
  const [previews, setPreviews] = useState([])
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [imageToDelete, setImageToDelete] = useState(null)

  useEffect(() => {
    publicApi.getCategories().then((res) => setCategories(res.data.data || [])).catch(() => {})
  }, [])

  useEffect(() => {
    if (!isEdit) return
    adminApi
      .getProduct(id)
      .then((res) => {
        const product = res.data.data
        setForm({
          name: product.name || '',
          category: product.category || '',
          description: product.description || '',
          capacity: product.capacity || '',
          material: product.material || '',
          shape: product.shape || '',
          neckSize: product.neckSize || '',
          color: product.color || '',
          price: product.price ?? '',
          mrp: product.mrp ?? '',
          rating: product.rating ?? '',
          minimumOrderQuantity: product.minimumOrderQuantity ?? '',
          featured: Boolean(product.featured),
          status: product.status || 'ACTIVE',
          specificationsText: JSON.stringify(product.specifications || {}, null, 2),
        })
        setExistingImages(product.images || [])
      })
      .catch((error) => toast.push(error.message, 'error'))
      .finally(() => setLoading(false))
  }, [id, isEdit, toast])

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file))
    setPreviews(urls)
    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [files])

  const payload = useMemo(() => {
    let specifications = {}
    try {
      specifications = JSON.parse(form.specificationsText || '{}')
    } catch {
      specifications = {}
    }
    return {
      name: form.name,
      category: form.category,
      description: form.description,
      capacity: form.capacity,
      material: form.material,
      shape: form.shape,
      neckSize: form.neckSize,
      color: form.color,
      price: Number(form.price),
      mrp: Number(form.mrp),
      rating: Number(form.rating),
      minimumOrderQuantity: Number(form.minimumOrderQuantity),
      featured: form.featured,
      status: form.status,
      specifications,
    }
  }, [form])

  function update(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function onFilesSelected(event) {
    const selected = Array.from(event.target.files || [])
    const valid = selected.filter((file) => {
      const okType = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
      const okSize = file.size <= 5 * 1024 * 1024
      if (!okType) toast.push(`${file.name} must be JPG, PNG, or WEBP`, 'error')
      if (!okSize) toast.push(`${file.name} exceeds 5MB`, 'error')
      return okType && okSize
    })
    setFiles((current) => [...current, ...valid])
    event.target.value = ''
  }

  async function uploadPending(productId) {
    if (!files.length) return
    const data = new FormData()
    files.forEach((file) => data.append('images', file))
    await adminApi.uploadImages(productId, data)
  }

  async function onSubmit(event) {
    event.preventDefault()
    try {
      JSON.parse(form.specificationsText || '{}')
    } catch {
      toast.push('Specifications must be valid JSON', 'error')
      return
    }
    setSaving(true)
    try {
      if (isEdit) {
        await adminApi.updateProduct(id, payload)
        await uploadPending(id)
        toast.push('Product updated')
      } else {
        const res = await adminApi.createProduct(payload)
        await uploadPending(res.data.data.id)
        toast.push('Product created')
      }
      navigate('/admin/products')
    } catch (error) {
      toast.push(error.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  async function confirmDeleteImage() {
    try {
      const res = await adminApi.deleteImage(id, imageIdFromPath(imageToDelete))
      setExistingImages(res.data.data.images || [])
      toast.push('Image deleted')
    } catch (error) {
      toast.push(error.message, 'error')
    } finally {
      setImageToDelete(null)
    }
  }

  if (loading) return <Loading label="Loading product..." />

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-navy">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
        <Link to="/admin/products" className="text-sm font-semibold text-navy">Back to list</Link>
      </div>
      <form onSubmit={onSubmit} className="space-y-5 rounded-2xl bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['name', 'Product Name'],
            ['capacity', 'Capacity'],
            ['material', 'Material'],
            ['shape', 'Shape'],
            ['neckSize', 'Neck Size'],
            ['color', 'Colour'],
            ['price', 'Price'],
            ['mrp', 'MRP'],
            ['rating', 'Rating (0–5)'],
            ['minimumOrderQuantity', 'Minimum Order Quantity'],
          ].map(([name, label]) => (
            <label key={name} className="text-sm font-semibold text-navy">
              {label}
              <input
                required={['name', 'capacity', 'material', 'shape', 'price'].includes(name)}
                name={name}
                value={form[name]}
                onChange={update}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal"
              />
            </label>
          ))}
          <label className="text-sm font-semibold text-navy">
            Product Category
            <select required name="category" value={form.category} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal">
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>{category.name}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-navy">
            Product Status
            <select name="status" value={form.status} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal">
              <option value="ACTIVE">Active</option>
              <option value="DISABLED">Disabled</option>
            </select>
          </label>
        </div>
        <label className="block text-sm font-semibold text-navy">
          Product Description
          <textarea required name="description" rows="4" value={form.description} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-normal" />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Product Specifications (JSON)
          <textarea name="specificationsText" rows="6" value={form.specificationsText} onChange={update} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 font-mono text-xs font-normal" />
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-navy">
          <input type="checkbox" name="featured" checked={form.featured} onChange={update} />
          Featured Product
        </label>

        {isEdit && (
          <div>
            <p className="text-sm font-semibold text-navy">Current images</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {existingImages.map((image) => (
                <div key={image} className="relative">
                  <img src={imageUrl(image)} alt="" className="h-24 w-24 rounded-xl object-cover" />
                  <button type="button" onClick={() => setImageToDelete(image)} className="absolute -right-2 -top-2 rounded-full bg-red-600 px-2 py-0.5 text-xs text-white">
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="text-sm font-semibold text-navy">Upload images (JPG, PNG, WEBP, max 5MB)</p>
          <input type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" multiple onChange={onFilesSelected} className="mt-2 block text-sm" />
          <div className="mt-3 flex flex-wrap gap-3">
            {previews.map((preview, index) => (
              <div key={preview} className="relative">
                <img src={preview} alt="Selected preview" className="h-24 w-24 rounded-xl object-cover" />
                <button
                  type="button"
                  onClick={() => setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index))}
                  className="absolute -right-2 -top-2 rounded-full bg-navy px-2 py-0.5 text-xs text-white"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <button disabled={saving} className="rounded-xl bg-orange px-5 py-3 text-sm font-bold text-white disabled:opacity-60">
          {saving ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
        </button>
      </form>
      <ConfirmDialog
        open={Boolean(imageToDelete)}
        title="Delete image?"
        message="This image will be removed from the product."
        confirmLabel="Delete"
        danger
        onCancel={() => setImageToDelete(null)}
        onConfirm={confirmDeleteImage}
      />
    </div>
  )
}
