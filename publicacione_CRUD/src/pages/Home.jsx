import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import Nav from '../components/Nav'

const Home = () => {
  const navigate = useNavigate()
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
  const user  = localStorage.getItem('fakestore_user')  || sessionStorage.getItem('fakestore_user') || ''

  useEffect(() => {
    if (!token) navigate('/')
  }, [navigate, token])

  const handleLogout = () => {
    localStorage.removeItem('fakestore_token')
    localStorage.removeItem('fakestore_user')
    localStorage.removeItem('fakestore_email')
    sessionStorage.removeItem('fakestore_token')
    sessionStorage.removeItem('fakestore_user')
    sessionStorage.removeItem('fakestore_email')
    navigate('/')
  }

  return (
    <div className="flex flex-col min-h-screen" style={{background:'linear-gradient(135deg,#fdf2f8 0%,#fce7f3 100%)'}}>
      {token && <Nav />}
      <div className="flex flex-col items-center justify-center flex-grow px-4">
        <div className="text-center max-w-sm">
          <h1 className="text-4xl font-bold mb-2 text-[#e82085]">
            Bienvenido{user ? `, ${user}` : ''}
          </h1>
          <p className="text-slate-400 mt-3 leading-relaxed text-sm">
            Explora tus publicaciones en el apartado <b>publicaciones</b>.
          </p>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate('/posts')}
            className="px-8 py-3 rounded-2xl text-white text-sm font-semibold transition"
            style={{background:'linear-gradient(135deg,#ec4899,#be185d)', boxShadow:'0 8px 24px rgba(236,72,153,0.25)'}}
          >
            Ver publicaciones
          </button>
          <button
            onClick={handleLogout}
            className="px-8 py-3 rounded-2xl text-sm font-semibold transition border-2 border-pink-200 text-pink-400 hover:bg-white"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  )
}

export default Home
