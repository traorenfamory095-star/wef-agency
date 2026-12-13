import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { ArrowRight, Menu, MessageCircle, Sparkles, X } from "lucide-react"

const links = [["Accueil", "/"], ["Services", "/services"], ["Réalisations", "/realisations"], ["Formations", "/formations"], ["À propos", "/a-propos"], ["FAQ", "/faq"], ["Contact", "/contact"]]

function Header() {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? "bg-blue-600/15 text-blue-300" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`
  const closeMenu = () => setOpen(false)

  return <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900 text-white shadow-sm">
    <div className="hidden items-center justify-between border-b border-slate-800/80 bg-slate-950 px-6 py-2 text-xs text-slate-400 md:flex">
      <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Solutions créatives, numériques et professionnelles</span>
      <span className="flex items-center gap-2"><MessageCircle size={14} className="text-emerald-400" /> WEF Agency · Kinshasa</span>
    </div>
    <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <Link to="/" onClick={closeMenu} className="group flex items-center gap-3" aria-label="WEF Agency, accueil">
        <span className="relative h-[50px] w-[74px] shrink-0 overflow-hidden rounded-md bg-white shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-105"><img src="/wef-logo.jpeg" alt="" className="absolute left-[-24px] top-[-19px] w-[123px] max-w-none" /></span>
        <span><span className="block text-lg font-black tracking-tight">WEF <span className="text-blue-400">AGENCY</span></span><span className="block text-[11px] tracking-wide text-slate-400">WebIprint_Efocréa</span></span>
      </Link>
      <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
        {links.map(([label, to]) => <NavLink key={to} to={to} end={to === "/"} className={linkClass}>{label}</NavLink>)}
      </nav>
      <div className="hidden lg:block"><Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-500"><Sparkles size={15} /> Demander un devis <ArrowRight size={15} /></Link></div>
      <div className="flex items-center gap-2 lg:hidden">
        <Link to="/contact" onClick={closeMenu} className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold">Devis</Link>
        <button type="button" className="rounded-lg p-2 text-slate-200 hover:bg-slate-800" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </div>
    {open && <nav aria-label="Navigation mobile" className="grid gap-1 border-t border-slate-800 bg-slate-900 px-4 py-3 lg:hidden">{links.map(([label, to]) => <NavLink key={to} to={to} end={to === "/"} onClick={closeMenu} className={linkClass}>{label}</NavLink>)}<Link to="/contact" onClick={closeMenu} className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold">Demander un devis <ArrowRight size={16} /></Link></nav>}
  </header>
}

export default Header