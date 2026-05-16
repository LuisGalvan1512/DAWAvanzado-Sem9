# Laboratorio de Renderizado en Next.js 🚀

Este proyecto es un laboratorio práctico y demostrativo construido con **Next.js (App Router)** para explorar y contrastar las diferentes estrategias de renderizado: **Client-Side Rendering (CSR)**, **Server-Side Rendering (SSR)** y enfoques híbridos.

A través de diferentes aplicaciones integradas, el proyecto ilustra cómo y cuándo utilizar cada estrategia de obtención de datos para optimizar el rendimiento, el SEO y la interactividad.

## 🌟 Proyectos Incluidos

### 1. Portafolio Principal (`/`)
Un punto de entrada moderno con un diseño vibrante (efectos neón, fondos con ruido, animaciones de entrada) que enlaza a las distintas demostraciones del laboratorio.

### 2. Pokémon Pokedex (CSR) - `/pokemon-csr`
- **Estrategia:** Client-Side Rendering.
- **Descripción:** Obtiene datos de un Pokémon aleatorio desde la [PokeAPI](https://pokeapi.co/) directamente en el navegador usando `useEffect` y `useState`.
- **Características:** Muestra un estado de carga dinámico y permite visualizar las peticiones en la pestaña "Network" del navegador.

### 3. Pokémon Pokedex (SSR) - `/pokemon-ssr`
- **Estrategia:** Server-Side Rendering.
- **Descripción:** Realiza la petición a la [PokeAPI](https://pokeapi.co/) en el servidor antes de enviar el HTML al cliente.
- **Características:** El contenido llega completamente renderizado, ideal para SEO. Carga instantánea sin spinners en el cliente.

### 4. Dashboard de Clima Híbrido - `/weather`
- **Estrategia:** Híbrido (SSR + CSR).
- **Descripción:** Muestra el clima de Lima renderizado desde el servidor (carga rápida, optimizada para SEO) usando [Open-Meteo API](https://open-meteo.com/). Paralelamente, incluye un widget interactivo (CSR) que permite buscar el clima en otras partes del mundo en tiempo real.
- **Características:** Incluye una tabla comparativa en vivo entre las ventajas y desventajas de SSR vs CSR.

### 5. CINEVORTEX (Clon de Netflix) - `/movies`
- **Estrategia:** Full Stack / Híbrido Avanzado.
- **Descripción:** Una interfaz premium estilo plataforma de streaming que consume la [OMDb API](https://www.omdbapi.com/).
- **Características SSR:** Carga catálogos iniciales (Marvel, Star Wars, Harry Potter) desde el servidor garantizando un SEO perfecto y una primera pintura rápida (First Contentful Paint).
- **Características CSR:** Implementa una barra de búsqueda en tiempo real (con debouncing) que filtra películas dinámicamente sin recargar la página, y un Modal interactivo detallado para ver información extendida de la película seleccionada.

## 🛠️ Tecnologías Utilizadas

- **Framework:** [Next.js](https://nextjs.org/) (App Router) v15+
- **Librería UI:** [React](https://react.dev/) v19
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/) v4
- **Peticiones HTTP:** [Axios](https://axios-http.com/)
- **Iconos:** [Lucide React](https://lucide.dev/)

## ⚙️ Requisitos Previos

Para ejecutar la búsqueda en vivo de la aplicación **CINEVORTEX**, necesitas una API Key de **OMDb**.
1. Consigue una clave gratuita en: [http://www.omdbapi.com/apikey.aspx](http://www.omdbapi.com/apikey.aspx)

## 🚀 Instalación y Ejecución

1. **Clonar el repositorio y acceder a la carpeta del proyecto:**
   ```bash
   cd my-first-project
   ```

2. **Instalar las dependencias:**
   ```bash
   npm install
   # o yarn install
   ```

3. **Configurar las variables de entorno:**
   Crea un archivo `.env.local` en la raíz del proyecto y añade tu API Key de OMDb:
   ```env
   NEXT_PUBLIC_OMDB_API_KEY=tu_api_key_aqui
   ```

4. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   # o yarn dev
   ```

5. **Abrir en el navegador:**
   Visita [http://localhost:3000](http://localhost:3000) para explorar el laboratorio.

---
*Desarrollado como proyecto educativo y de demostración de arquitectura en Next.js.*
