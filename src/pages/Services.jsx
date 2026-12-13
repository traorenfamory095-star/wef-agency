import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, CheckCircle2, ChevronRight, Filter, MessageSquare, Sparkles } from "lucide-react"
import services from "../data/services"

const getCategory = service => {
  const id = Number(service.id)
  if (id <= 6) return "admin"
  if (id <= 14) return "design"
  if (id <= 26) return "print"
  if (id <= 28 || id >= 36) return "it"
  if (id <= 33) return "media"
  return "formation"
}

const categoryDefinitions = [
  { id: "all", label: "Tous les services" },
  { id: "print", label: "Imprimerie & Papeterie" },
  { id: "design", label: "Design Graphique" },
  { id: "media", label: "Photo, Vidéo & Événements" },
  { id: "it", label: "Informatique & Développement" },
  { id: "admin", label: "Assistance Administrative" },
  { id: "formation", label: "Formations" },
]

const tariffLabels = {
  noirBlanc: "Noir & blanc", noirBlancEnLigne: "Noir & blanc en ligne",
  couleur: "Couleur", couleurEnLigne: "Couleur en ligne", standard: "Standard",
  A3: "Format A3", noirBlancSimple: "Noir & blanc simple",
  noirBlancComplexe: "Noir & blanc complexe", autreTarif: "Autre tarif",
  simpleTexteNoirBlanc: "Texte simple, noir & blanc",
  simpleTexteCouleur: "Texte simple, couleur", imageNoirBlanc: "Image, noir & blanc",
  imageCouleur: "Image, couleur", simple: "Simple", complexe: "Complexe",
}

function Services() {
  const [activeCategory, setActiveCategory] = useState("all")
  const categories = useMemo(() => categoryDefinitions.map(category => ({
    ...category,
    label: category.id === "all" ? category.label + " (" + services.length + ")" : category.label,
  })), [])
  const filteredServices = useMemo(() => services.filter(service =>
    activeCategory === "all" || getCategory(service) === activeCategory
  ), [activeCategory])

  return <main className="space-y-16 py-8 sm:py-12">
    <section className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700"><Sparkles className="h-3.5 w-3.5"/><span>Catalogue Officiel WEF Agency</span></div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Nos services</h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">Découvrez nos prestations bureautiques et graphiques et choisissez le service adapté à votre besoin.</p>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-2 hidden items-center gap-1.5 text-xs font-medium text-slate-400 sm:flex"><Filter className="h-3.5 w-3.5"/>Filtrer par pôle :</span>
        {categories.map(category => <button key={category.id} type="button" aria-pressed={activeCategory === category.id} onClick={() => setActiveCategory(category.id)} className={"rounded-xl px-4 py-2 text-xs font-semibold transition-all " + (activeCategory === category.id ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50")}>{category.label}</button>)}
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Catalogue des services">
      {filteredServices.length ? <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">{filteredServices.map(service => {
        const Icon = service.icone
        const tariffs = Object.entries(service.tarifs || {}).filter(([, value]) => value).slice(0, 2)
        return <article key={service.id} id={"service-card-" + service.id} className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-blue-300 hover:shadow-md">
          <div>
            <div className="relative h-44 overflow-hidden bg-slate-100">
              {service.image ? <img src={service.image} alt={service.nom} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" style={service.id === 31 ? { objectPosition: "center top" } : undefined} loading="lazy"/> : <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-blue-900 text-blue-200">{Icon && <Icon size={42}/>}</div>}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"/>
              <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white shadow">#{service.id}</span>
              <span className="absolute bottom-3 left-3 rounded-md border border-slate-700/60 bg-slate-900/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">{tariffs.length ? "Tarifs disponibles" : "Tarif à préciser"}</span>
            </div>
            <div className="p-6">
              <div className="mb-2.5 flex items-center gap-2.5"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">{Icon && <Icon className="h-4 w-4"/>}</span><h2 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">{service.nom}</h2></div>
              <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
              <div className="space-y-1.5 border-y border-slate-100 py-3 text-xs text-slate-600">{tariffs.length ? tariffs.map(([key, value]) => <div key={key} className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600"/><span className="truncate">{tariffLabels[key] || key}: {value}</span></div>) : <p>Contactez-nous pour connaître le tarif de cette prestation.</p>}</div>
            </div>
          </div>
          <div className="p-6 pt-0"><div className="flex items-center gap-2"><Link to={"/services/" + service.id} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"><span>Voir le service</span><ChevronRight className="h-4 w-4"/></Link><Link to="/contact" state={{ serviceId: String(service.id) }} className="rounded-xl border border-slate-300 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50" title="Demander un devis direct">Devis</Link></div></div>
        </article>
      })}</div> : <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm"><h2 className="text-xl font-bold text-slate-900">Aucune prestation dans cette catégorie</h2><p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">Choisissez un autre pôle ou affichez tous les services.</p><button type="button" onClick={() => setActiveCategory("all")} className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500">Afficher tous les services</button></div>}
    </section>

    <section className="relative overflow-hidden bg-slate-900 py-16 text-white md:py-20"><div className="pointer-events-none absolute inset-0 opacity-10"><div className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-blue-500 blur-3xl"/><div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-indigo-500 blur-3xl"/></div><div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"><span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400"><Sparkles className="h-3.5 w-3.5"/>Accompagnement d'excellence</span><h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">Vous avez un projet ? <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">Parlons-en.</span></h2><p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">Expliquez-nous votre besoin et notre équipe vous accompagnera dans sa réalisation.</p><div className="flex flex-col items-center justify-center gap-4 sm:flex-row"><Link to="/contact" className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0 sm:w-auto"><span>Demander un devis</span><ArrowRight className="h-4 w-4"/></Link><Link to="/contact" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-8 py-3.5 text-base font-semibold text-slate-200 transition-all duration-200 hover:bg-slate-700 hover:text-white sm:w-auto"><MessageSquare className="h-4 w-4 text-slate-400"/><span>Nous contacter</span></Link></div></div></section>
  </main>
}

export default Services