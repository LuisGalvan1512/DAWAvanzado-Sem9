'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, X, Play, Plus, ThumbsUp, ChevronDown, Volume2, Info } from 'lucide-react'

const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY

export default function StreamingClient({ trending, scifi, adventure }: any) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState<any>(null)
  
  // Película destacada en el banner principal
  const heroMovie = trending?.length > 0 ? trending[0] : null;

  // Efecto de búsqueda CSR (debounced)
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length > 2) {
        setLoading(true)
        try {
          const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
          setResults(res.data.Search || [])
        } catch (error) {
          console.error(error)
        }
        setLoading(false)
      } else {
        setResults([])
      }
    }, 600)
    return () => clearTimeout(timer)
  }, [query])

  // Obtener detalles completos para el Modal (Netflix view)
  const openDetails = async (id: string) => {
    try {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`)
      setSelectedMovie(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  // Componente interno para renderizar los "Rows" (Carruseles horizontales)
  const renderRow = (title: string, movies: any[]) => {
    if (!movies || movies.length === 0) return null;
    return (
      <div className="mb-6 md:mb-10 relative z-10 group/row">
        <div className="flex items-center gap-3 px-4 md:px-12 mb-3">
          <h3 className="text-lg md:text-2xl font-bold text-[#e5e5e5] hover:text-white cursor-pointer transition-colors flex items-center gap-2">
            {title} 
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/50 ml-2">
              🌍 SSR
            </span>
          </h3>
          <span className="text-pink-500 text-sm font-semibold opacity-0 group-hover/row:opacity-100 transition-opacity cursor-pointer hover:underline">Explorar ▸</span>
        </div>
        {/* Scroll Container */}
        <div className="flex gap-2 overflow-x-auto pb-8 pt-4 px-4 md:px-12 [&::-webkit-scrollbar]:hidden snap-x">
          {movies.map((movie) => (
            <div 
              key={movie.imdbID}
              onClick={() => openDetails(movie.imdbID)}
              className="flex-none w-[130px] md:w-[220px] aspect-[2/3] relative group snap-start cursor-pointer origin-center transition-all duration-300 hover:scale-110 hover:z-40 rounded-md"
            >
              <img 
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/141414/555?text=No+Poster'} 
                alt={movie.Title} 
                className="w-full h-full object-cover rounded-md shadow-lg" 
              />
              {/* Overlay on hover (Netflix card style) */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md flex flex-col justify-end p-2 md:p-3">
                <div className="flex gap-1 md:gap-2 mb-2">
                   <button className="bg-white rounded-full p-1.5 md:p-2 text-black hover:bg-gray-300 transition-colors shadow-lg"><Play fill="currentColor" size={12} className="md:w-4 md:h-4"/></button>
                   <button className="border-2 border-gray-400 rounded-full p-1.5 md:p-2 text-white hover:border-white transition-colors bg-black/30"><Plus size={12} className="md:w-4 md:h-4"/></button>
                   <button className="border-2 border-gray-400 rounded-full p-1.5 md:p-2 text-white hover:border-white transition-colors ml-auto bg-black/30"><ChevronDown size={12} className="md:w-4 md:h-4"/></button>
                </div>
                <h4 className="font-bold text-[10px] md:text-sm text-white truncate drop-shadow-md">{movie.Title}</h4>
                <div className="flex items-center gap-2 mt-1 drop-shadow-md">
                  <span className="text-[10px] md:text-xs text-green-500 font-bold">98% para ti</span>
                  <span className="border border-gray-500 px-1 text-[8px] md:text-[10px] text-gray-300 rounded-sm">{movie.Year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#141414] text-white font-sans overflow-x-hidden selection:bg-[#E50914] selection:text-white">
      {/* Navbar Streaming Style */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${query.length > 0 ? 'bg-[#141414] shadow-2xl' : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent'} pt-6 pb-6 px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-4`}>
        <div className="flex items-center gap-8">
          <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-transparent bg-clip-text tracking-tighter cursor-pointer drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">CINEVORTEX</h1>
          <div className="hidden md:flex gap-4 text-sm font-medium text-gray-300">
            <a href="#" className="text-white font-bold">Inicio</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Series</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Películas</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Novedades populares</a>
          </div>
        </div>
        
        {/* Barra de búsqueda dinámica (CSR) */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <span className="hidden lg:inline-flex items-center px-2 py-1 rounded text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/50 whitespace-nowrap animate-pulse">
            ⚡ Búsqueda CSR
          </span>
          <div className="relative w-full md:w-80 group transition-all duration-300">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className={`h-5 w-5 ${query.length > 0 ? 'text-white' : 'text-gray-400 group-focus-within:text-white'}`} />
            </div>
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2 bg-black/60 border border-gray-600 focus:border-pink-500 text-white focus:bg-black focus:outline-none transition-all placeholder-gray-400 text-sm rounded-md"
              placeholder="Títulos, personas, géneros..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {loading && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-pink-500"></div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Resultados CSR vs Portada SSR */}
      {query.length > 2 ? (
        <div className="pt-32 px-6 md:px-12 min-h-screen bg-[#141414] animate-in fade-in duration-500">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
            <h2 className="text-xl md:text-2xl text-gray-400">Resultados en vivo para: <span className="text-white font-bold">"{query}"</span></h2>
            <span className="inline-flex w-fit items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/50">
              ⚡ Contenido renderizado en cliente (CSR) sin recargar la página
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-2 md:gap-x-4 gap-y-12">
            {results.map((movie) => (
              <div 
                key={movie.imdbID}
                onClick={() => openDetails(movie.imdbID)}
                className="aspect-[2/3] relative cursor-pointer hover:scale-110 hover:z-20 transition-transform duration-300 rounded-md group"
              >
                <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/141414/555?text=No+Poster'} alt={movie.Title} className="w-full h-full object-cover rounded-md shadow-lg" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-300 rounded-md flex items-end justify-center pb-4">
                  <Play className="text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" size={32} fill="currentColor" />
                </div>
              </div>
            ))}
          </div>
          {results.length === 0 && !loading && (
            <div className="text-center text-gray-500 mt-20 text-xl md:text-2xl font-light">
              No se encontraron coincidencias para "{query}".<br/> <span className="text-sm mt-2 block">Intenta con otros títulos o géneros.</span>
            </div>
          )}
        </div>
      ) : (
        <div className="animate-in fade-in duration-1000">
          {/* Hero Banner SSR (Estilo Netflix) */}
          {heroMovie && (
            <div className="relative h-[65vh] md:h-[85vh] w-full mb-4">
              <div className="absolute inset-0">
                <img 
                  src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop" 
                  alt="Hero" 
                  className="w-full h-full object-cover opacity-70" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/20 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/60 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-[15%] md:bottom-[25%] left-6 md:left-12 max-w-2xl z-10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 rounded text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/50">
                    🌍 SSR (Server)
                  </span>
                  <div className="flex items-center gap-2 text-pink-500 font-black tracking-[0.2em] text-sm drop-shadow-lg">
                    <span className="w-4 h-4 text-xs flex items-center justify-center border-2 border-pink-500 rounded-sm">V</span>
                    ORIGINAL DE VORTEX
                  </div>
                </div>
                
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 drop-shadow-2xl uppercase tracking-widest text-white leading-none">
                  {heroMovie.Title}
                </h2>
                
                <div className="flex items-center gap-4 text-xs md:text-sm font-semibold text-gray-300 mb-6 drop-shadow-md">
                  <span className="text-green-500 font-bold">99% coincidencia</span>
                  <span>{heroMovie.Year}</span>
                  <span className="border border-gray-600 px-1 text-xs rounded-sm">TV-MA</span>
                  <span className="flex items-center"><Volume2 size={16} className="mr-1"/> Dolby Vision</span>
                </div>

                <p className="text-sm md:text-xl text-gray-200 mb-8 drop-shadow-lg max-w-xl line-clamp-3 md:line-clamp-none font-medium text-shadow-sm">
                  La épica historia continúa. Descubre el increíble universo donde los héroes nacen y las leyendas se forjan en esta espectacular entrega cargada de acción, misterio y efectos visuales de vanguardia.
                </p>

                <div className="flex gap-3 md:gap-4">
                  <button 
                    onClick={() => openDetails(heroMovie.imdbID)}
                    className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded md:rounded-md font-bold hover:bg-white/80 transition-colors"
                  >
                    <Play fill="currentColor" size={24} /> <span className="hidden md:inline">Reproducir</span><span className="md:hidden">Ver</span>
                  </button>
                  <button 
                    onClick={() => openDetails(heroMovie.imdbID)}
                    className="flex items-center gap-2 bg-[#6d6d6eb3] text-white px-6 md:px-8 py-2 md:py-3 rounded md:rounded-md font-bold hover:bg-[#6d6d6e66] transition-colors"
                  >
                    <Info size={24} /> <span className="hidden md:inline">Más información</span><span className="md:hidden">Info</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Sliders SSR */}
          <div className="relative z-20 md:-mt-24 pb-20">
            {renderRow("Populares en Nexflix", trending)}
            {renderRow("Ciencia Ficción y Fantasía", scifi)}
            {renderRow("Aventuras Épicas", adventure)}
          </div>
        </div>
      )}

      {/* Modal / Panel de Detalles Estilo Netflix */}
      {selectedMovie && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto">
          {/* Backdrop */}
          <div className="absolute inset-0" onClick={() => setSelectedMovie(null)}></div>
          
          <div className="bg-[#181818] rounded-none md:rounded-xl max-w-4xl w-full min-h-screen md:min-h-0 relative animate-in zoom-in-95 duration-200 shadow-2xl z-10 my-auto overflow-hidden">
            <button 
              onClick={() => setSelectedMovie(null)}
              className="absolute top-4 right-4 bg-[#181818] p-2 rounded-full text-white hover:bg-gray-700 transition-colors z-20 shadow-lg"
            >
              <X size={24} />
            </button>
            
            {/* Portada del Modal */}
            <div className="relative h-[45vh] md:h-[50vh] w-full">
              <div className="absolute inset-0">
                <img 
                  src={selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop'} 
                  alt={selectedMovie.Title} 
                  className="w-full h-full object-cover opacity-90" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#181818]/80 via-transparent to-transparent"></div>
              </div>
              
              <div className="absolute bottom-6 left-6 md:left-10 w-full pr-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 text-white drop-shadow-2xl">{selectedMovie.Title}</h2>
                <div className="flex flex-wrap gap-3">
                  <button className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2 rounded font-bold hover:bg-white/80 transition-colors shadow-lg">
                    <Play fill="currentColor" size={20} /> Reproducir
                  </button>
                  <button className="border border-gray-400 bg-black/40 rounded-full p-2 text-white hover:border-white hover:bg-white/10 transition-all">
                    <Plus size={24}/>
                  </button>
                  <button className="border border-gray-400 bg-black/40 rounded-full p-2 text-white hover:border-white hover:bg-white/10 transition-all">
                    <ThumbsUp size={24}/>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Info del Modal */}
            <div className="p-6 md:p-10 flex flex-col md:flex-row gap-8 text-sm">
              <div className="md:w-2/3">
                <div className="flex flex-wrap items-center gap-3 mb-4 font-semibold text-gray-300">
                  <span className="text-green-500 font-bold">98% coincidencia</span>
                  <span>{selectedMovie.Year}</span>
                  <span className="border border-gray-600 px-1 text-xs text-gray-400 rounded-sm">{selectedMovie.Rated || '16+'}</span>
                  <span>{selectedMovie.Runtime}</span>
                  <span className="border border-gray-600 px-1 text-xs text-gray-400 rounded-sm">HD</span>
                </div>
                
                <p className="text-base md:text-lg text-white mb-6 leading-relaxed">
                  {selectedMovie.Plot !== 'N/A' ? selectedMovie.Plot : 'No hay sinopsis detallada disponible para este título.'}
                </p>
              </div>
              
              <div className="md:w-1/3 space-y-4 text-sm">
                <div>
                  <span className="text-[#777]">Elenco: </span>
                  <span className="text-white hover:underline cursor-pointer">{selectedMovie.Actors}</span>
                </div>
                <div>
                  <span className="text-[#777]">Géneros: </span>
                  <span className="text-white hover:underline cursor-pointer">{selectedMovie.Genre}</span>
                </div>
                <div>
                  <span className="text-[#777]">Dirección: </span>
                  <span className="text-white hover:underline cursor-pointer">{selectedMovie.Director}</span>
                </div>
                <div>
                  <span className="text-[#777]">Valoración IMDB: </span>
                  <span className="text-white font-bold text-green-500">{selectedMovie.imdbRating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
