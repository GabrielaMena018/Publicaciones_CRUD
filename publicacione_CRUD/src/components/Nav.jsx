import { Link } from 'react-router'

const Nav = () => {
  return (
    <nav style={{background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)'}}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
         
          <span className="text-white font-bold text-lg">Pinky Social</span>
        </div>

        <ul className="flex items-center gap-1">
          <li>
            <Link
              to="/home"
              className="text-pink-100 hover:text-white hover:bg-white/20 px-4 py-2 rounded-xl text-sm font-medium transition"
            >
              Inicio
            </Link>
          </li>
          <li>
            <Link
              to="/posts"
              className="text-pink-100 hover:text-white hover:bg-white/20 px-4 py-2 rounded-xl text-sm font-medium transition"
            >
              Publicaciones
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Nav
