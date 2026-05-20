import { useRef, useEffect } from 'react'

const ConfirmModal = ({ title, message, onConfirm, onCancel, isOpen = false, isDangerous = false }) => {
  const overlayRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onCancel && onCancel() }
    if (isOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onCancel])

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onCancel && onCancel()
  }

  if (!isOpen) return null

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
      style={{background: 'rgba(190,24,93,0.15)', backdropFilter: 'blur(4px)'}}
      aria-modal="true"
      role="dialog"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-8"
           style={{boxShadow: '0 25px 60px rgba(236,72,153,0.2)'}}>

        <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{message}</p>

        <div className="mt-7 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => onCancel && onCancel()}
            className="px-5 py-2.5 rounded-2xl border-2 border-slate-100 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => onConfirm && onConfirm()}
            className="px-6 py-2.5 rounded-2xl text-sm font-semibold text-white transition"
            style={{background: isDangerous ? 'linear-gradient(135deg, #f43f5e, #be123c)' : 'linear-gradient(135deg, #ec4899, #be185d)'}}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
