'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, X, Star, Calendar, Clock, Film } from 'lucide-react'

const API_KEY = 'fd13df73'

export default function SearchClient() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState<any>(null)
  const [detailsLoading, setDetailsLoading] = useState(false)

  // Búsqueda con debounce para no saturar la API
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length > 2) {
        setLoading(true)
        try {
          const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
          if (res.data.Search) {
            setResults(res.data.Search)
          } else {
            setResults([])
          }
        } catch (error) {
          console.error("Error fetching data:", error)
        }
        setLoading(false)
      } else {
        setResults([])
      }
    }, 600) // 600ms de retraso

    return () => clearTimeout(timer)
  }, [query])

  // Obtener detalles para el modal
  const openDetails = async (id: string) => {
    setDetailsLoading(true)
    try {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`)
      setSelectedMovie(res.data)
    } catch (error) {
      console.error("Error fetching details:", error)
    }
    setDetailsLoading(false)
  }

  return (
    <div className="w-full">
      {/* Input de Búsqueda Interactiva */}
      <div className="relative max-w-2xl mx-auto mb-10 group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
        </div>
        <input
          type="text"
          className="w-full pl-12 pr-4 py-4 bg-gray-800/80 backdrop-blur-md border border-gray-700 text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-xl text-lg placeholder-gray-400"
          placeholder="Busca tu película o serie favorita (ej. Inception)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {loading && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
             <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
          </div>
        )}
      </div>

      {/* Explicación de CSR */}
      {query.length > 0 && (
        <div className="max-w-2xl mx-auto mb-8 p-4 bg-blue-900/20 rounded-xl border border-blue-500/30 flex items-start gap-4 text-left">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <span className="text-blue-400 text-xl">🚀</span>
          </div>
          <div>
            <h4 className="text-blue-400 font-semibold">Ventaja CSR (Client-Side Rendering)</h4>
            <p className="text-gray-400 text-sm mt-1">
              Esta búsqueda ocurre en tiempo real directamente en tu navegador. Al escribir "{query}", no necesitamos recargar la página entera, lo que brinda una experiencia interactiva muy fluida para el usuario.
            </p>
          </div>
        </div>
      )}

      {/* Resultados de Búsqueda (Grid) */}
      {results.length > 0 && (
        <div className="mb-12 text-left">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
             <Search className="text-blue-500"/> Resultados en vivo
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {results.map((movie) => (
              <div 
                key={movie.imdbID}
                onClick={() => openDetails(movie.imdbID)}
                className="group relative cursor-pointer rounded-xl overflow-hidden shadow-lg bg-gray-800 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300"
              >
                {movie.Poster !== 'N/A' ? (
                  <img src={movie.Poster} alt={movie.Title} className="w-full h-72 object-cover" />
                ) : (
                  <div className="w-full h-72 bg-gray-700 flex items-center justify-center text-gray-500"><Film size={48}/></div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
                  <h3 className="text-white font-medium truncate">{movie.Title}</h3>
                  <p className="text-blue-400 text-sm">{movie.Year}</p>
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-opacity shadow-lg">
                    Ver Detalles
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal de Detalles */}
      {selectedMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm text-left">
          <div className="bg-gray-900 border border-gray-700 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col md:flex-row animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setSelectedMovie(null)}
              className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-gray-300 hover:text-white hover:bg-red-500 transition-colors z-10"
            >
              <X size={24} />
            </button>
            
            <div className="md:w-2/5 shrink-0">
              {selectedMovie.Poster !== 'N/A' ? (
                 <img src={selectedMovie.Poster} alt={selectedMovie.Title} className="w-full h-full object-cover rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none" />
              ) : (
                <div className="w-full h-full min-h-[300px] bg-gray-800 flex items-center justify-center"><Film size={64} className="text-gray-600"/></div>
              )}
            </div>
            
            <div className="p-8 md:w-3/5 text-white">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3 py-1 bg-blue-600/20 text-blue-400 text-xs font-semibold rounded-full border border-blue-500/30">
                  {selectedMovie.Type.toUpperCase()}
                </span>
                <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-semibold rounded-full border border-gray-700 flex items-center">
                  <Star size={12} className="mr-1 text-yellow-500" /> {selectedMovie.imdbRating}
                </span>
                <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-semibold rounded-full border border-gray-700 flex items-center">
                  <Calendar size={12} className="mr-1 text-purple-400" /> {selectedMovie.Year}
                </span>
                <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-semibold rounded-full border border-gray-700 flex items-center">
                  <Clock size={12} className="mr-1 text-green-400" /> {selectedMovie.Runtime}
                </span>
              </div>
              
              <h2 className="text-4xl font-bold mb-2">{selectedMovie.Title}</h2>
              <p className="text-gray-400 text-sm mb-6">{selectedMovie.Genre}</p>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2 text-gray-200">Sinopsis</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {selectedMovie.Plot !== 'N/A' ? selectedMovie.Plot : 'No hay sinopsis disponible.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm bg-gray-800/50 p-4 rounded-xl border border-gray-700/50">
                <div>
                  <span className="block text-gray-500 mb-1">Director</span>
                  <span className="font-medium text-gray-200">{selectedMovie.Director}</span>
                </div>
                <div>
                  <span className="block text-gray-500 mb-1">Elenco</span>
                  <span className="font-medium text-gray-200">{selectedMovie.Actors}</span>
                </div>
                <div>
                  <span className="block text-gray-500 mb-1">Premios</span>
                  <span className="font-medium text-gray-200">{selectedMovie.Awards}</span>
                </div>
                <div>
                  <span className="block text-gray-500 mb-1">Recaudación</span>
                  <span className="font-medium text-gray-200">{selectedMovie.BoxOffice || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
