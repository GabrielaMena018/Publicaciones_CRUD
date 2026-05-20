import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import Nav from '../components/Nav'
import PostForm from '../components/PostForm'
import ConfirmModal from '../components/ConfirmModal'

const Posts = () => {
  const [posts,   setPosts]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')
  const [searchTerm,   setSearchTerm]   = useState('')
  const [currentPage,  setCurrentPage]  = useState(1)
  const itemsPerPage = 10
  const navigate = useNavigate()
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')

  const filteredPosts = posts.filter((post) => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return true
    return [post.title, post.body].join(' ').toLowerCase().includes(query)
  })

  const totalPages   = Math.max(1, Math.ceil(filteredPosts.length / itemsPerPage))
  const startIndex   = (currentPage - 1) * itemsPerPage
  const currentPosts = filteredPosts.slice(startIndex, startIndex + itemsPerPage)

  useEffect(() => {
    if (!token) { navigate('/'); return }

    const fetchPosts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) throw new Error('Error al cargar las publicaciones')
        const data = await response.json()
        setPosts(data.map((post) => ({ ...post, source: 'api' })))
      } catch (err) {
        setError(err.message || 'No se pudieron cargar las publicaciones')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [navigate, token])

  const handlePageChange   = (page) => setCurrentPage(page)
  const handleSearchChange = (e)    => { setSearchTerm(e.target.value); setCurrentPage(1) }

  const handleEditPost = async (postId) => {
    setPostError('')
    setLoadingPostDetail(true)
    const localPost = posts.find((post) => post.id === postId)
    if (localPost) { setEditingPost(localPost); setShowPostForm(true); setLoadingPostDetail(false); return }
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      if (!response.ok) throw new Error('Error al cargar la publicación')
      const data = await response.json()
      setEditingPost({ ...data, source: 'api' })
      setShowPostForm(true)
    } catch (err) {
      setPostError(err.message || 'No se pudo cargar la publicación')
    } finally {
      setLoadingPostDetail(false)
    }
  }

  const handleUpdatePost = async (formData) => {
    setPostError(''); setPostSuccess(''); setPostSubmitting(true)
    const isLocalPost = editingPost?.source !== 'api'
    try {
      if (isLocalPost) {
        setPosts((prev) => prev.map((p) => p.id === editingPost.id ? { ...p, ...formData, source: p.source || 'local' } : p))
        setPostSuccess('Publicación actualizada correctamente.')
        setShowPostForm(false); setEditingPost(null); return
      }
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${editingPost.id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData)
      })
      if (!response.ok) throw new Error('Error actualizando publicación')
      const data = await response.json()
      setPosts((prev) => prev.map((p) => (p.id === editingPost.id ? { ...data, source: 'api' } : p)))
      setPostSuccess('Publicación actualizada correctamente.')
      setShowPostForm(false); setEditingPost(null)
    } catch (err) {
      setPostError(err.message || 'No se pudo actualizar la publicación')
    } finally { setPostSubmitting(false) }
  }

  const handleDeletePost   = (postId) => { setPostToDelete(postId); setShowDeleteConfirm(true) }
  const cancelDeletePost   = ()       => { setShowDeleteConfirm(false); setPostToDelete(null) }

  const confirmDeletePost = async () => {
    if (!postToDelete) return
    setPostError(''); setPostSuccess(''); setShowDeleteConfirm(false)
    try {
      const post = posts.find((p) => p.id === postToDelete)
      if (post?.source !== 'api') {
        setPosts((prev) => prev.filter((p) => p.id !== postToDelete))
        setPostSuccess('Publicación eliminada correctamente.')
        setPostToDelete(null); return
      }
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postToDelete}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Error eliminando publicación')
      setPosts((prev) => prev.filter((p) => p.id !== postToDelete))
      setPostSuccess('Publicación eliminada correctamente.')
      setPostToDelete(null)
    } catch (err) {
      setPostError(err.message || 'No se pudo eliminar la publicación')
      setPostToDelete(null)
    }
  }

  const [showPostForm,      setShowPostForm]      = useState(false)
  const [postSubmitting,    setPostSubmitting]    = useState(false)
  const [postError,         setPostError]         = useState('')
  const [postSuccess,       setPostSuccess]       = useState('')
  const [editingPost,       setEditingPost]       = useState(null)
  const [loadingPostDetail, setLoadingPostDetail] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [postToDelete,      setPostToDelete]      = useState(null)

  const handleCreatePost = async (formData) => {
    setPostError(''); setPostSuccess(''); setPostSubmitting(true)
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData)
      })
      if (!response.ok) throw new Error('Error creando publicación')
      const data    = await response.json()
      const newPost = { ...formData, id: "20", source: 'local' }
      setPosts((prev) => [newPost, ...(prev || [])])
      setPostSuccess('Publicación creada correctamente. ID: ' +  newPost.id)
      setShowPostForm(false); setEditingPost(null); setCurrentPage(1)
      console.log('jsonplaceholder created post:', data)
    } catch (err) {
      setPostError(err.message || 'No se pudo crear la publicación')
    } finally { setPostSubmitting(false) }
  }

  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)'}}>
      {token && <Nav />}

      <main className="container mx-auto px-4 py-8">


        <div className="mb-8 space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold" style={{color: '#be185d'}}>Publicaciones</h1>
             
            </div>
            <div className="flex items-center gap-4">
              
              <button
                type="button"
                onClick={() => { setEditingPost(null); setShowPostForm((s) => !s) }}
                className="rounded-2xl px-5 py-3 text-sm font-semibold text-white transition"
                style={{background: 'linear-gradient(135deg, #ec4899, #be185d)', boxShadow: '0 8px 24px rgba(236,72,153,0.3)'}}
              >
                + Nueva publicación
              </button>
            </div>
          </div>


          <div className="max-w-xl relative gap-4">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
            </svg>
            <input
              id="post-search"
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Buscar por título o contenido..."
              className="w-full rounded-2xl border-2 border-pink-100 bg-white pl-11 pr-4 py-3 text-slate-700 outline-none shadow-sm transition focus:border-pink-400"
            />
            
          </div>
          <div className="rounded-2xl bg-white px-5 py-3 shadow-sm border border-pink-100">
                <p className="text-xs text-slate-400">Total publicaciones</p>
                <p className="mt-0.5 text-2xl font-bold" style={{color: '#ec4899'}}>{filteredPosts.length}</p>
              </div>
        </div>

    
        {postError   && (
          <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {postError}
          </div>
        )}
        {postSuccess && (
          <div className="mb-4 rounded-2xl border border-pink-200 bg-pink-50 px-4 py-3 text-sm text-pink-700">
            {postSuccess}
          </div>
        )}

        {showPostForm && (
          <PostForm
            initialData={editingPost || {}}
            onSubmit={editingPost ? handleUpdatePost : handleCreatePost}                                
            submitting={postSubmitting || loadingPostDetail}
            onClose={() => { setShowPostForm(false); setEditingPost(null) }}
          />
        )}

        <ConfirmModal
          title="Confirmar eliminación"
          message="¿Estás seguro de que deseas eliminar esta publicación? Esta acción no se puede deshacer."
          isOpen={showDeleteConfirm}
          isDangerous={true}
          onConfirm={confirmDeletePost}
          onCancel={cancelDeletePost}
        />

  
        <div className="overflow-hidden rounded-3xl bg-white shadow-lg border border-pink-100"
             style={{boxShadow: '0 8px 32px rgba(236,72,153,0.1)'}}>
          <div className="px-6 py-4 flex items-center justify-between"
               style={{background: 'linear-gradient(135deg, #fdf2f8, #fce7f3)', borderBottom: '1px solid #fbcfe8'}}>
            <h2 className="text-base font-semibold" style={{color: '#be185d'}}>Listado de publicaciones</h2>
            <span className="text-xs text-pink-400 font-medium">
              Página {currentPage} de {totalPages}
            </span>
          </div>

          <div className="p-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <div className="w-10 h-10 rounded-full border-4 border-pink-200 border-t-pink-500 animate-spin"></div>
                <p className="text-pink-400 text-sm">Cargando publicaciones...</p>
              </div>
            ) : error ? (
              <div className="rounded-2xl bg-red-50 px-4 py-6 text-red-600 text-sm">{error}</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead>
                    <tr style={{background: '#fdf2f8'}}>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide rounded-l-xl" style={{color: '#be185d'}}>ID</th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide" style={{color: '#be185d'}}>Título</th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide" style={{color: '#be185d'}}>Contenido</th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide" style={{color: '#be185d'}}>userId</th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide rounded-r-xl" style={{color: '#be185d'}}>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentPosts.map((post, i) => (
                      <tr
                        key={post.id}
                        className="transition hover:bg-pink-50"
                        style={{borderBottom: i < currentPosts.length - 1 ? '1px solid #fce7f3' : 'none'}}
                      >
                        <td className="px-4 py-4 text-sm font-mono text-slate-400">{post.id}</td>
                        <td className="px-4 py-4 text-sm font-medium text-slate-700 max-w-xs" style={{wordBreak:'break-word'}}>
                          {post.title}
                          {post.source === 'local' && (
                            <span className="ml-2 inline-flex rounded-full px-2 py-0.5 text-xs font-medium"
                                  style={{background:'#fce7f3', color:'#be185d'}}>
                              nuevo
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-sm text-slate-500 max-w-sm" style={{wordBreak:'break-word'}}>{post.body}</td>
                        <td className="px-4 py-4">
                          <span className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                                style={{background:'#fdf2f8', color:'#ec4899'}}>
                            U{post.userId}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditPost(post.id)}
                              disabled={loadingPostDetail}
                              className=" px-3 py-1.5 text-xs font-semibold text-white transition disabled:opacity-50"
                              style={{background: 'linear-gradient(135deg, #60a5fa, #2563eb)'}}
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePost(post.id)}
                              className=" px-3 py-1.5 text-xs font-semibold text-white transition"
                              style={{background: 'linear-gradient(135deg, #f87171, #dc2626)'}}
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

        
                <div className="mt-6 flex flex-col gap-3 rounded-2xl px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                     style={{background:'#fdf2f8'}}>
                  <div className="text-sm font-medium" style={{color:'#be185d'}}>
                    Página {currentPage} de {totalPages}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="rounded-xl border-2 border-pink-200 bg-white px-4 py-2 text-sm font-medium text-pink-500 transition hover:bg-pink-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      ← Anterior
                    </button>

                    {[...Array(totalPages)].map((_, index) => {
                      const page = index + 1
                      return (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(page)}
                          className="rounded-xl px-4 py-2 text-sm font-semibold transition"
                          style={currentPage === page
                            ? {background:'linear-gradient(135deg,#ec4899,#be185d)', color:'white'}
                            : {background:'white', color:'#ec4899', border:'2px solid #fbcfe8'}}
                        >
                          {page}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="rounded-xl border-2 border-pink-200 bg-white px-4 py-2 text-sm font-medium text-pink-500 transition hover:bg-pink-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Siguiente →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Posts
