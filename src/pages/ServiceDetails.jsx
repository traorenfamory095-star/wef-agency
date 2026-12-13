import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Clock, MessageSquare, PhoneCall, ShieldCheck, Sparkles, Tag } from "lucide-react"
import services from "../data/services"

const categoryForService = service => {
  const id = Number(service.id)
  if (id <= 6) return "Assistance Administrative"
  if (id <= 14) return "Design Graphique"
  if (id <= 26) return "Imprimerie & Papeterie"
  if (id <= 28 || id >= 36) return "Informatique & Développement"
  if (id <= 33) return "Photo, Vidéo & Événements"
  return "Formations"
}

const tariffLabels = {
  noirBlanc: "Noir & blanc", noirBlancEnLigne: "Noir & blanc en ligne", couleur: "Couleur",
  couleurEnLigne: "Couleur en ligne", standard: "Standard", A3: "Format A3",
  noirBlancSimple: "Noir & blanc simple", noirBlancComplexe: "Noir & blanc complexe",
  autreTarif: "Autre tarif", simpleTexteNoirBlanc: "Texte simple, noir & blanc",
  simpleTexteCouleur: "Texte simple, couleur", imageNoirBlanc: "Image, noir & blanc",
  imageCouleur: "Image, couleur", simple: "Simple", complexe: "Complexe",
}

function ServiceDetails() {
  const { id } = useParams()
  const service = services.find(item => String(item.id) === id)

  if (!service) return <main className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6"><h1 className="text-2xl font-bold text-slate-900">Service introuvable</h1><p className="mt-3 text-slate-600">Cette prestation n’est pas disponible dans le catalogue.</p><Link to="/services" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500"><ArrowLeft className="h-4 w-4" /> Retour aux services</Link></main>

  const otherServices = services.filter(item => item.id !== service.id).slice(0, 3)
  const tariffs = Object.entries(service.tarifs || {}).filter(([, value]) => value)
  const Icon = service.icone
  const pricingModel = tariffs.length ? "Tarification par option" : "Tarification sur devis"
  const priceIndication = tariffs.length ? tariffs.map(([key, value]) => (tariffLabels[key] || key) + " : " + value).join(" · ") : "Contactez-nous pour obtenir un devis"

  return <div className="space-y-14 py-6 sm:py-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Fil d'Ariane" className="mb-8 flex items-center space-x-2 overflow-x-auto whitespace-nowrap text-xs text-slate-500 sm:text-sm">
        <Link to="/" className="transition-colors hover:text-blue-600">Accueil</Link><ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
        <Link to="/services" className="transition-colors hover:text-blue-600">Services</Link><ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
        <span className="truncate font-semibold text-slate-900">{service.nom}</span>
      </nav>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative h-64 w-full overflow-hidden bg-slate-900 sm:h-96">
          {service.image ? <img src={service.image} alt={service.nom} className="h-full w-full object-cover opacity-85" /> : <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-blue-900 text-blue-200">{Icon && <Icon size={64} />}</div>}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-10 sm:right-10">
            <div className="mb-3 flex flex-wrap items-center gap-2"><span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow">{categoryForService(service)}</span><span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-semibold text-blue-200 backdrop-blur-sm">{pricingModel}</span></div>
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{service.nom}</h1>
          </div>
        </div>

        <div className="space-y-12 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <section><h2 className="mb-3 flex items-center gap-2.5 text-xl font-bold text-slate-900 sm:text-2xl"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">{Icon && <Icon className="h-5 w-5" />}</span><span>Présentation de la prestation</span></h2><p className="text-base leading-relaxed text-slate-700 sm:text-lg">{service.description}</p></section>
              <section className="pt-4"><h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900"><Sparkles className="h-5 w-5 text-blue-600" /> Informations sur la prestation</h3><div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">{["Prestation : " + service.nom, "Pôle : " + categoryForService(service)].map(item => <div key={item} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" /><span className="text-sm font-medium leading-snug text-slate-800">{item}</span></div>)}</div></section>
              <section className="space-y-4 pt-4"><h3 className="mb-3 text-lg font-bold text-slate-900">Options et tarifs disponibles</h3>{tariffs.length ? <div className="space-y-2.5">{tariffs.map(([key, value]) => <div key={key} className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-3 text-sm text-slate-800"><span className="h-2 w-2 rounded-full bg-blue-600" /><span>{tariffLabels[key] || key} : <strong>{value}</strong></span></div>)}</div> : <p className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-sm leading-relaxed text-slate-700">Aucun tarif détaillé n’est indiqué pour cette prestation. Contactez-nous pour demander un devis.</p>}<div className="flex items-center gap-3 rounded-xl bg-slate-100 p-4 text-sm font-medium text-slate-700"><Clock className="h-5 w-5 shrink-0 text-blue-600" /><span>Le délai de réalisation sera précisé lors de votre demande.</span></div></section>
            </div>

            <aside className="space-y-6 lg:col-span-4"><div className="space-y-6 rounded-2xl bg-slate-900 p-6 text-white shadow-xl sm:p-8">
              <div><span className="text-xs font-semibold uppercase tracking-wider text-blue-400">Structure de facturation</span><h2 className="mt-1 text-xl font-bold text-white">{pricingModel}</h2></div>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-4"><span className="mb-1 block text-xs text-slate-400">Repère tarifaire :</span><p className="text-sm font-bold leading-relaxed text-blue-300">{priceIndication}</p></div>
              <p className="text-xs leading-relaxed text-slate-300">Les options et tarifs indiqués dépendent de la prestation sélectionnée. Contactez l’agence pour préciser votre besoin.</p>
              <div className="space-y-3 pt-2"><Link to="/contact" state={{ serviceId: String(service.id) }} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-500"><Tag className="h-4 w-4" /> Commander cette prestation</Link><Link to="/contact" state={{ serviceId: String(service.id) }} className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3.5 text-sm font-semibold text-slate-200 transition-all hover:bg-slate-700 hover:text-white">Demander un devis gratuit <ArrowRight className="h-4 w-4" /></Link></div>
              <div className="space-y-2 border-t border-slate-800 pt-4 text-xs text-slate-400"><div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" /><span>Les modalités sont précisées avec l’agence.</span></div><div className="flex items-center gap-2"><PhoneCall className="h-4 w-4 shrink-0 text-blue-400" /><span>Contact direct via la page Contact.</span></div></div>
            </div></aside>
          </div>

          <section className="border-t border-slate-200 pt-10">
            <div className="mb-6 flex items-center justify-between"><h2 className="text-lg font-bold text-slate-900">Découvrir d'autres services complémentaires</h2><Link to="/services" className="text-xs font-semibold text-blue-600 hover:underline">Tous les services →</Link></div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">{otherServices.map(other => { const OtherIcon = other.icone; return <Link key={other.id} to={"/services/" + other.id} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group rounded-xl border border-slate-200 p-4 text-left transition-all hover:border-blue-400 hover:bg-blue-50/30"><div className="mb-2 flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">{OtherIcon && <OtherIcon className="h-4 w-4" />}</span><span className="truncate text-xs font-bold text-slate-900">{other.nom}</span></div><p className="line-clamp-2 text-xs text-slate-500">{other.description}</p></Link> })}</div>
          </section>
        </div>
      </div>
    </div>

    <section id="cta-final-section" className="relative overflow-hidden bg-slate-900 py-16 text-white md:py-20"><div className="pointer-events-none absolute inset-0 opacity-10"><div className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-blue-500 blur-3xl" /><div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-indigo-500 blur-3xl" /></div><div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"><span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400"><Sparkles className="h-3.5 w-3.5" /> Accompagnement d'excellence</span><h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">Vous avez un projet ? <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">Parlons-en.</span></h2><p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">Expliquez-nous votre besoin et notre équipe vous accompagnera dans sa réalisation.</p><div className="flex flex-col items-center justify-center gap-4 sm:flex-row"><Link to="/contact" state={{ serviceId: String(service.id) }} className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 sm:w-auto">Demander un devis <ArrowRight className="h-4 w-4" /></Link><Link to="/contact" state={{ serviceId: String(service.id) }} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-8 py-3.5 text-base font-semibold text-slate-200 transition-all duration-200 hover:bg-slate-700 hover:text-white sm:w-auto"><MessageSquare className="h-4 w-4 text-slate-400" /> Nous contacter</Link></div></div></section>
  </div>
}

export default ServiceDetails