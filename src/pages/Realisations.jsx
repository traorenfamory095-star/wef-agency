import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Eye, Filter, FolderOpen, MessageSquare, Sparkles, X } from "lucide-react"
import projects from "../data/projects"

const filterOptions = ["Tous", "Design", "Branding", "Web", "Impression", "Photo & Vidéo", "Événementiel"]

function ProjectDetailModal({ project, onClose }) {
  if (!project) return null
  const description = project.description || project.fullDescription || project.shortDescription

  return <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }} role="presentation">
    <section role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl">
      <button type="button" onClick={onClose} aria-label="Fermer les détails du projet" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-blue-600"><X size={20}/></button>
      {project.image && <div className="relative h-56 overflow-hidden bg-slate-900 sm:h-80"><img src={project.image} alt={project.title} className="h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"/><div className="absolute bottom-5 left-6 right-16 text-white"><span className="text-xs font-semibold uppercase tracking-wider text-blue-200">{project.category || "Réalisation WEF Agency"}</span><h2 id="project-modal-title" className="mt-1 text-2xl font-black sm:text-3xl">{project.title}</h2></div></div>}
      <div className="space-y-5 p-6 sm:p-8">
        {!project.image && <><span className="text-xs font-semibold uppercase tracking-wider text-blue-700">{project.category || "Réalisation WEF Agency"}</span><h2 id="project-modal-title" className="text-2xl font-black text-slate-900">{project.title}</h2></>}
        {project.client && <p className="text-sm text-slate-500">Client : <strong className="text-slate-800">{project.client}</strong>{project.year && <span> · {project.year}</span>}</p>}
        {description && <p className="text-sm leading-7 text-slate-600">{description}</p>}
        {Array.isArray(project.deliverables) && project.deliverables.length > 0 && <div><h3 className="text-sm font-bold text-slate-900">Prestations réalisées</h3><div className="mt-3 flex flex-wrap gap-2">{project.deliverables.map(item => <span key={item} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">{item}</span>)}</div></div>}
        <Link to="/contact" onClick={onClose} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500">Parler d’un projet similaire <ArrowRight size={16}/></Link>
      </div>
    </section>
  </div>
}

function Realisations() {
  const [activeFilter, setActiveFilter] = useState("Tous")
  const [selectedProject, setSelectedProject] = useState(null)
  const filteredProjects = useMemo(() => projects.filter(project => activeFilter === "Tous" || project.category === activeFilter), [activeFilter])

  return <main className="space-y-16 py-8 sm:py-12">
    <section className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700"><Sparkles size={14}/> Portfolio Réalisations & cas clients</span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Nos réalisations</h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">Explorez les projets et travaux menés par WEF Agency pour ses clients.</p>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-2 hidden items-center gap-1.5 text-xs font-medium text-slate-400 sm:flex"><Filter size={14}/> Catégorie :</span>
        {filterOptions.map(filter => <button key={filter} type="button" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${activeFilter === filter ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}>{filter}</button>)}
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {filteredProjects.length > 0 ? <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">{filteredProjects.map(project => <button key={project.id} type="button" onClick={() => setSelectedProject(project)} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
        <div className="relative h-56 w-full overflow-hidden bg-slate-100">{project.image ? <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy"/> : <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-blue-900 text-white"><FolderOpen size={34}/></div>}<div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-90"/>{project.category && <span className="absolute left-3 top-3 rounded-full bg-slate-900/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">{project.category}</span>}{project.year && <span className="absolute right-3 top-3 rounded bg-white/90 px-2.5 py-0.5 text-[11px] font-mono font-medium text-slate-800">{project.year}</span>}<span className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100"><span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 shadow-lg"><Eye size={14}/> Voir les détails du projet</span></span></div>
        <div className="flex flex-1 flex-col p-6">{project.client && <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-400">Client : {project.client}</span>}<h2 className="mb-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">{project.title}</h2><p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-600">{project.shortDescription || project.description}</p>{Array.isArray(project.deliverables) && <div className="flex flex-wrap gap-1.5">{project.deliverables.slice(0, 3).map(item => <span key={item} className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">{item}</span>)}</div>}<div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-blue-600"><span>Consulter l'étude de cas</span><ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></div></div>
      </button>)}</div> : <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><FolderOpen size={26}/></span><h2 className="mt-5 text-xl font-bold text-slate-900">{projects.length ? "Aucun projet dans cette catégorie" : "Galerie en préparation"}</h2><p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">{projects.length ? "Choisissez une autre catégorie ou affichez tous les projets." : "Les réalisations seront ajoutées ici dès que leurs visuels et descriptions officiels seront disponibles."}</p>{projects.length > 0 && activeFilter !== "Tous" && <button type="button" onClick={() => setActiveFilter("Tous")} className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500">Afficher tous les projets</button>}</div>}
    </section>

    <section id="cta-final-section" className="relative overflow-hidden bg-slate-900 py-16 text-white md:py-20"><div className="pointer-events-none absolute inset-0 opacity-10"><div className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-blue-500 blur-3xl"/><div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-indigo-500 blur-3xl"/></div><div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"><span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400"><Sparkles size={14}/> Accompagnement d'excellence</span><h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">Vous avez un projet ? <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">Parlons-en.</span></h2><p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">Expliquez-nous votre besoin et notre équipe vous accompagnera dans sa réalisation.</p><div className="flex flex-col items-center justify-center gap-4 sm:flex-row"><Link to="/contact" className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0 sm:w-auto"><span>Demander un devis</span><ArrowRight size={16}/></Link><Link to="/contact" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-8 py-3.5 text-base font-semibold text-slate-200 transition-all duration-200 hover:bg-slate-700 hover:text-white sm:w-auto"><MessageSquare size={16} className="text-slate-400"/><span>Nous contacter</span></Link></div></div></section>
    {selectedProject && <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)}/>}
  </main>
}

export default Realisations
