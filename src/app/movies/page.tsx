import axios from 'axios'
import StreamingClient from './StreamingClient'

const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY

// Función SSR para traer diferentes categorías simulando Netflix
async function getMoviesBySearch(query: string) {
  try {
    const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&type=movie`)
    return res.data.Search || []
  } catch (error) {
    console.error("Error SSR fetching:", error)
    return []
  }
}

export default async function MoviesPage() {
  // SSR: Traemos varias colecciones antes de renderizar la página
  const trending = await getMoviesBySearch('marvel')
  const scifi = await getMoviesBySearch('star wars')
  const adventure = await getMoviesBySearch('harry potter')

  // Pasamos los datos iniciales al componente cliente
  return (
    <StreamingClient 
      trending={trending} 
      scifi={scifi} 
      adventure={adventure} 
    />
  )
}
