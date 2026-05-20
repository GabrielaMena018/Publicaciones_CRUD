import { useState, useEffect, useRef } from 'react'

const PostForm = ({ initialData = {}, onSubmit, submitting = false, onClose }) => {
  const [form, setForm] = useState(() => ({
    title:  '',
    body:   '',
    userId: '',
    ...initialData,
    userId: initialData.userId ? String(initialData.userId) : ''
  }))

  const isEditing  = !!initialData?.id
  const overlayRef = useRef(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit && onSubmit({ ...form, userId: Number(form.userId) })
  }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose && onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose && onClose()
  }

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
      style={{background: 'rgba(190,24,93,0.15)', backdropFilter: 'blur(4px)'}}
      aria-modal="true"
      role="dialog"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl"
           style={{boxShadow: '0 25px 60px rgba(236,72,153,0.2)'}}>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-800">
              {isEditing ? 'Editar publicación' : 'Nueva publicación'}
            </h3>
            <p className="text-sm text-slate-400 mt-0.5">
              {isEditing ? 'Modifica los datos de la publicación' : 'Completa los campos para crear una publicación'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onClose && onClose()}
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:bg-pink-50 hover:text-pink-500 transition"
          >
            ✕
          </button>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">Título</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Título de la publicación"
              className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-pink-400 focus:bg-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">Contenido</label>
            <textarea
              name="body"
              value={form.body}
              onChange={handleChange}
              placeholder="Escribe el contenido aquí..."
              className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-pink-400 focus:bg-white"
              rows={4}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              User ID <span className="font-normal text-slate-400">(1–10)</span>
            </label>
            <input
              name="userId"
              type="number"
              min="1"
              max="10"
              value={form.userId}
              onChange={handleChange}
              placeholder="Ej: 1"
              className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-pink-400 focus:bg-white"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => onClose && onClose()}
              className="px-5 py-2.5 rounded-2xl border-2 border-slate-100 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-2xl text-sm font-semibold text-white transition disabled:opacity-60 disabled:cursor-not-allowed"
              style={{background: 'linear-gradient(135deg, #ec4899, #be185d)'}}
            >
              {submitting ? 'Guardando...' : isEditing ? 'Actualizar publicación' : 'Guardar publicación'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostForm
