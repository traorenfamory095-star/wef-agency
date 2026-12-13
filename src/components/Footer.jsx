import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUp, ExternalLink, Mail, MapPin, MessageCircle, Phone, ShieldAlert, X } from "lucide-react"
import services from "../data/services"

const navigation = [["Accueil", "/"], ["Nos Services", "/services"], ["Réalisations", "/realisations"], ["Formations", "/formations"], ["À propos", "/a-propos"], ["FAQ", "/faq"], ["Contact & Devis", "/contact"]]
const information = {
  mentions: { title: "Mentions légales", body: "Les informations légales officielles de WEF Agency seront publiées après validation par l’agence." },
  confidentialite: { title: "Politique de confidentialité", body: "Le formulaire prépare un e-mail sur votre appareil lorsque l’adresse de contact est configurée. Le site ne transmet pas directement vos données à un serveur." },
  cgv: { title: "CGV & Prestations", body: "Les tarifs affichés sont indicatifs lorsqu’ils sont disponibles. Contactez WEF Agency pour préciser votre demande et obtenir une proposition adaptée." },
}

function Footer() {
  const [activeModal, setActiveModal] = useState(null)
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL
  const contactPhone = import.meta.env.VITE_CONTACT_PHONE
  const contactWhatsapp = import.meta.env.VITE_CONTACT_WHATSAPP || "+225 07 88 99 00 11"
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return <footer id="main-footer" className="mt-16 border-t border-slate-800 bg-slate-950 pb-12 pt-16 text-slate-300">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 border-b border-slate-800 pb-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        <div className="space-y-4 lg:col-span-2">
          <Link to="/" className="flex items-center gap-3"><span className="relative h-[50px] w-[74px] shrink-0 overflow-hidden rounded-md bg-white shadow-md"><img src="/wef-logo.jpeg" alt="" className="absolute left-[-24px] top-[-19px] w-[123px] max-w-none" /></span><span><strong className="block text-xl tracking-tight text-white">WEF AGENCY</strong><small className="text-xs text-slate-400">WebIprint_Efocréa Agency</small></span></Link>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">Votre partenaire pour vos solutions créatives, graphiques, bureautiques, numériques et audiovisuelles.</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">{contactWhatsapp && <a href={`https://wa.me/${contactWhatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-950/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 transition-colors hover:bg-emerald-900/60"><MessageCircle size={15}/> WhatsApp direct</a>}<span className="text-xs text-slate-500">Kinshasa/RDC</span></div>
        </div>

        <div className="space-y-4"><h2 className="text-sm font-bold uppercase tracking-wider text-white">Navigation</h2><ul className="space-y-2.5 text-sm">{navigation.map(([label, to]) => <li key={to}><Link to={to} className={`transition-colors ${to === "/contact" ? "font-medium text-blue-400 hover:text-blue-300" : "text-slate-400 hover:text-white"}`}>{label}</Link></li>)}</ul></div>

        <div className="space-y-4"><h2 className="text-sm font-bold uppercase tracking-wider text-white">Pôles d’expertise</h2><ul className="space-y-2.5 text-sm">{services.slice(0, 5).map(service => <li key={service.id}><Link to={`/services/${service.id}`} className="block truncate text-slate-400 transition-colors hover:text-blue-400">{service.nom}</Link></li>)}<li><Link to="/services" className="mt-1 inline-flex items-center gap-1 text-xs text-blue-400 hover:underline">Voir tous les services <ExternalLink size={12}/></Link></li></ul></div>

        <div className="space-y-4"><h2 className="text-sm font-bold uppercase tracking-wider text-white">Contact & Agence</h2><ul className="space-y-3 text-sm">{contactWhatsapp && <li><a href={`https://wa.me/${contactWhatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="flex items-start gap-2.5 text-slate-400 transition-colors hover:text-emerald-400"><MessageCircle size={16} className="mt-0.5 shrink-0 text-emerald-400"/><span><small className="block text-xs text-slate-500">WhatsApp</small>Écrire à WEF Agency</span></a></li>}{contactEmail && <li><a href={`mailto:${contactEmail}`} className="flex items-start gap-2.5 text-slate-400 transition-colors hover:text-blue-400"><Mail size={16} className="mt-0.5 shrink-0 text-blue-400"/><span><small className="block text-xs text-slate-500">E-mail</small>{contactEmail}</span></a></li>}{contactPhone && <li><a href={`tel:${contactPhone.replace(/\s+/g, "")}`} className="flex items-start gap-2.5 text-slate-400 transition-colors hover:text-blue-400"><Phone size={16} className="mt-0.5 shrink-0 text-blue-400"/><span><small className="block text-xs text-slate-500">Téléphone</small>{contactPhone}</span></a></li>}<li className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-slate-400"><MapPin size={16} className="mt-0.5 shrink-0 text-rose-400"/><span>Kinshasa/RDC</span></li>{!contactWhatsapp && !contactEmail && !contactPhone && <li><Link to="/contact" className="text-blue-400 transition-colors hover:text-blue-300">Contacter l’agence</Link></li>}</ul></div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-slate-400 md:flex-row"><p>© {new Date().getFullYear()} WEF AGENCY. Tous droits réservés.</p><div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3"><button type="button" onClick={() => setActiveModal("mentions")} className="transition-colors hover:text-white">Mentions légales</button><button type="button" onClick={() => setActiveModal("confidentialite")} className="transition-colors hover:text-white">Politique de confidentialité</button><button type="button" onClick={() => setActiveModal("cgv")} className="transition-colors hover:text-white">CGV & Prestations</button><button type="button" onClick={scrollToTop} title="Remonter en haut" aria-label="Remonter en haut" className="rounded-md bg-slate-800 p-1.5 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"><ArrowUp size={16}/></button></div></div>
    </div>

    {activeModal && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" onMouseDown={event => { if (event.target === event.currentTarget) setActiveModal(null) }} role="presentation"><section role="dialog" aria-modal="true" aria-labelledby="footer-info-title" className="relative w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-200 shadow-2xl"><div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-4"><h2 id="footer-info-title" className="flex items-center gap-2 text-lg font-bold text-white"><ShieldAlert size={20} className="text-blue-400"/>{information[activeModal].title}</h2><button type="button" onClick={() => setActiveModal(null)} aria-label="Fermer" className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"><X size={18}/></button></div><p className="text-sm leading-7 text-slate-300">{information[activeModal].body}</p><div className="mt-6 border-t border-slate-800 pt-4 text-right"><button type="button" onClick={() => setActiveModal(null)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500">Fermer</button></div></section></div>}
  </footer>
}

export default Footer
