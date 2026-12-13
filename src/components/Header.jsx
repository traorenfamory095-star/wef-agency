import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Menu, X } from "lucide-react"

const links = [
  ["Accueil", "/"], ["Services", "/services"], ["Réalisations", "/realisations"],
  ["Formations", "/formations"], ["À propos", "/a-propos"], ["FAQ", "/faq"], ["Contact", "/contact"],
]

function Header() {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"}`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" onClick={() => setOpen(false)} className="text-xl font-black tracking-tight text-slate-900">WEF <span className="text-blue-700">Agency</span></Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {links.map(([label, to]) => <NavLink key={to} to={to} end={to === "/"} className={linkClass}>{label}</NavLink>)}
        </nav>
        <button type="button" className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <nav aria-label="Navigation mobile" className="grid gap-1 border-t border-slate-100 px-4 py-3 lg:hidden">
        {links.map(([label, to]) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)} className={linkClass}>{label}</NavLink>)}
      </nav>}
    </header>
  )
}

export default Header
