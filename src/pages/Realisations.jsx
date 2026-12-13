import { FolderOpen } from "lucide-react"
import projects from "../data/projects"
import ProjetCard from "../components/ProjetCard"

function Realisations() {
  return (
    <main className="mx-auto min-h-[55vh] max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Notre portfolio</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">Nos réalisations</h1>
        <p className="mt-4 text-slate-600">Quelques projets et travaux réalisés par WEF Agency.</p>
      </header>
      {projects.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <ProjetCard key={project.id} project={project} />)}</div> : (
        <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
          <FolderOpen className="mx-auto h-10 w-10 text-blue-600" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-bold text-slate-900">Galerie en préparation</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Les projets seront affichés ici dès que leurs visuels et descriptions officiels seront ajoutés.</p>
        </div>
      )}
    </main>
  )
}

export default Realisations
