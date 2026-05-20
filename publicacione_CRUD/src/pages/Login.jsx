import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'

const users = [
  { id: 1, email: '20240153@ricaldone.edu.sv',     username: 'Gabriela',     password: '123456'   },
  
]
const Login = () => {
  const [email, setEmail]           = useState('')
  const [password, setPassword]     = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError]           = useState('')
  const [loading, setLoading]       = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
    if (token) navigate('/home')
  }, [navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    if (!email.trim() || !password) { setError('Por favor completa email y contraseña.'); return }
    setLoading(true)
    try {
      const user = users.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
      )
      if (!user) throw new Error('Email o contraseña incorrectos.')
      const token   = `token-${user.id}-${Date.now()}`
      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('fakestore_token', token)
      storage.setItem('fakestore_user',  user.username)
      storage.setItem('fakestore_email', user.email)
      navigate('/home')
    } catch (error_) {
      setError(error_.message || 'Error al iniciar sesión. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
         style={{background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 60%, #fbcfe8 100%)'}}>

      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
          </div>
          <h1 className="text-3xl font-bold text-slate-800">Inicia sesión</h1>
          <p className="text-slate-400 text-sm mt-2">Ingresa tus credenciales para continuar</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl" style={{boxShadow:'0 20px 60px rgba(236,72,153,0.12)'}}>
          <form className="space-y-5" onSubmit={handleSubmit}>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@dominio.com"
                className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-4 py-3 text-slate-800 text-sm outline-none transition focus:border-pink-300 focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border-2 border-slate-100 bg-slate-50 px-4 py-3 text-slate-800 text-sm outline-none transition focus:border-pink-300 focus:bg-white"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-slate-500 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-pink-500"
                />
                Guardar sesión
              </label>
              <button type="button" className="text-sm font-medium transition" style={{color:'#ec4899'}}>
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-500">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl py-3 text-sm font-semibold text-white transition disabled:opacity-60 disabled:cursor-not-allowed"
              style={{background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)'}}
            >
              {loading ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </form>
        </div>

     

      </div>
    </div>
  )
}

export default Login
