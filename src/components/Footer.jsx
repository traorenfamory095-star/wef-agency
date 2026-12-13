import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="mt-16 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div><Link to="/" className="text-xl font-black text-white">WEF Agency</Link><p className="mt-3 max-w-sm text-sm leading-6">Services numériques, bureautiques, graphiques et audiovisuels.</p></div>
        <div><h2 className="font-semibold text-white">Explorer</h2><div className="mt-3 grid grid-cols-2 gap-2 text-sm">{[["Services", "/services"], ["Réalisations", "/realisations"], ["Formations", "/formations"], ["À propos", "/a-propos"], ["FAQ", "/faq"], ["Contact", "/contact"]].map(([label, to]) => <Link key={to} className="hover:text-white" to={to}>{label}</Link>)}</div></div>
        <div><h2 className="font-semibold text-white">WEF Agency</h2><p className="mt-3 text-sm leading-6">Découvrez nos prestations et contactez l’équipe pour toute demande.</p><Link className="mt-3 inline-block text-sm font-semibold text-blue-300 hover:text-white" to="/contact">Nous contacter →</Link></div>
      </div>
      <div className="border-t border-white/10"><p className="mx-auto max-w-7xl px-4 py-4 text-xs text-slate-400 sm:px-6 lg:px-8">© {new Date().getFullYear()} WEF Agency</p></div>
    </footer>
  )
}

export default Footer
