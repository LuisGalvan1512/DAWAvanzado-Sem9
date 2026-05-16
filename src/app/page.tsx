import Link from 'next/link'
import { Gamepad2, CloudSun, Film, Zap, Layers } from 'lucide-react'

export default function Home() {
  const projects = [
    {
      id: 'pokemon-csr',
      title: 'Pokémon Pokedex',
      subtitle: 'Client-Side Rendering (CSR)',
      description: 'Demostración de renderizado del lado del cliente. Los datos se obtienen desde el navegador (fetch/XHR) después de cargar la página.',
      icon: <Gamepad2 size={36} className="text-purple-300 drop-shadow-md" />,
      color: 'from-purple-500 to-indigo-600',
      badge: 'CSR',
      link: '/pokemon-csr'
    },
    {
      id: 'pokemon-ssr',
      title: 'Pokémon Pokedex',
      subtitle: 'Server-Side Rendering (SSR)',
      description: 'Demostración de renderizado del servidor. El HTML se pre-renderiza con datos inyectados en el backend antes de enviarse al navegador.',
      icon: <Layers size={36} className="text-emerald-300 drop-shadow-md" />,
      color: 'from-emerald-500 to-teal-600',
      badge: 'SSR',
      link: '/pokemon-ssr'
    },
    {
      id: 'weather',
      title: 'Dashboard de Clima',
      subtitle: 'Enfoque Híbrido (SSR + CSR)',
      description: 'Combina SSR para carga instantánea y optimizada (Lima) con CSR para interactividad asíncrona (Resto del mundo).',
      icon: <CloudSun size={36} className="text-orange-300 drop-shadow-md" />,
      color: 'from-orange-400 to-red-500',
      badge: 'Híbrido',
      link: '/weather'
    },
    {
      id: 'movies',
      title: 'CINEVORTEX',
      subtitle: 'Proyecto Integrador Final',
      description: 'Clon de Netflix con catálogos SEO-friendly (SSR) y motor de búsqueda interactivo en tiempo real (CSR). ¡Incluye interfaz Modal!',
      icon: <Film size={36} className="text-pink-300 drop-shadow-md" />,
      color: 'from-pink-500 to-rose-600',
      badge: 'Full Stack',
      link: '/movies'
    }
  ]

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-200 selection:bg-cyan-500/30 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay pointer-events-none z-10"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] -z-0 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-600/10 rounded-full blur-[150px] -z-0 pointer-events-none"></div>

      <main className="max-w-7xl mx-auto px-6 py-20 relative z-20">
        <header className="text-center mb-24 animate-in fade-in slide-in-from-top-10 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/50 text-cyan-400 text-sm font-semibold mb-8 shadow-lg shadow-cyan-900/20 backdrop-blur-md">
            <Zap size={16} className="text-cyan-400" /> Laboratorio de Renderizado en Next.js
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 drop-shadow-sm">
            Portafolio de Proyectos
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Explora las distintas estrategias de renderizado (<span className="text-purple-400 font-semibold">CSR</span> vs <span className="text-emerald-400 font-semibold">SSR</span>) aplicadas en aplicaciones prácticas construidas con React y Next.js.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <Link 
              href={project.link} 
              key={project.id} 
              className="group relative animate-in fade-in zoom-in-95"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'both' }}
            >
              {/* Efecto de borde brillante neón en hover */}
              <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.color} rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500 group-hover:duration-300`}></div>
              
              <div className="relative h-full bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 flex flex-col hover:bg-slate-800/90 transition-colors z-10 shadow-2xl">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${project.color} shadow-lg shadow-black/50 border border-white/20 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    {project.icon}
                  </div>
                  <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-slate-300 bg-slate-950/50 border border-slate-700/50 rounded-full shadow-inner backdrop-blur-md">
                    {project.badge}
                  </span>
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
                  {project.title}
                </h3>
                <h4 className="text-sm font-semibold text-cyan-400 mb-5 tracking-wide">{project.subtitle}</h4>
                
                <p className="text-slate-400 leading-relaxed flex-grow text-base mb-8">
                  {project.description}
                </p>
                
                <div className="flex items-center text-sm font-bold text-white bg-white/5 w-fit px-5 py-2.5 rounded-full border border-white/10 group-hover:bg-white/10 transition-colors">
                  <span>Abrir proyecto</span>
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2 text-cyan-400">➔</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <footer className="mt-32 text-center pb-8">
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-slate-700 to-transparent mx-auto mb-8"></div>
          <p className="text-slate-500 text-sm font-medium">
            Desarrollado con ❤️ usando Next.js App Router, Tailwind CSS y TypeScript.
          </p>
        </footer>
      </main>
    </div>
  )
}
