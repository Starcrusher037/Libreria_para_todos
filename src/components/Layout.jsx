import { BookOpen, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import libraryBg from '../assets/library-bg.svg'

export function Layout({ children }) {
  return (
    <div className="relative min-h-screen flex flex-col text-stone-900">
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      >
        <img
          src={libraryBg}
          alt=""
          className="h-full w-full object-cover blur-md scale-105"
        />
        <div className="absolute inset-0 bg-[#f6f1ea]/45" />
      </div>

      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#f97316] to-[#dc5609] flex items-center justify-center text-white shadow-sm shrink-0"
              aria-hidden="true"
            >
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-display text-lg font-bold leading-tight text-stone-900">
                Lecturas para Todos
              </span>
              <span className="block text-xs font-medium text-[#2a6b7c]">
                Sistema de consulta bibliotecaria
              </span>
            </div>
          </div>

          <nav
            aria-label="Navegación principal"
            className="inline-flex items-center bg-[#f4f1eb] p-1 rounded-full border border-stone-200/90 self-start sm:self-auto"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-[#f06d1a] to-[#dc5609] text-white shadow-xs'
                    : 'text-stone-700 hover:text-stone-900'
                }`
              }
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Catálogo por género</span>
            </NavLink>

            <NavLink
              to="/usuarios"
              className={({ isActive }) =>
                `inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-[#f06d1a] to-[#dc5609] text-white shadow-xs'
                    : 'text-stone-700 hover:text-stone-900'
                }`
              }
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Usuarios y préstamos</span>
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {children}
      </main>

      <footer className="bg-white/90 backdrop-blur-md border-t border-stone-200/80 mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-600">
          <span>Biblioteca Lecturas para Todos · Catálogo de solo lectura</span>
          <span className="font-semibold text-stone-700">
            Acceso abierto sin inicio de sesión
          </span>
        </div>
      </footer>
    </div>
  )
}
