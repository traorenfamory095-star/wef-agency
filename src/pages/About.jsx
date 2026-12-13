import { Link } from "react-router-dom"
import { ArrowRight, BriefcaseBusiness, Monitor, Palette, Video } from "lucide-react"

const areas = [
  { icon: BriefcaseBusiness, title: "Bureautique", text: "Saisie, création et mise en forme de documents, tableaux et pages de garde." },
  { icon: Palette, title: "Graphisme et personnalisation", text: "Cartes, badges, invitations et personnalisation de vêtements et produits." },
  { icon: Monitor, title: "Numérique", text: "Conception de projets, bases de données et développement de sites, logiciels et applications." },
  { icon: Video, title: "Audiovisuel", text: "Photographie, reportage événementiel et événements en direct." },
]

function About() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700">À propos</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">WEF Agency, des services pour vos projets</h1>
        <p className="mt-5 text-base leading-7 text-slate-600">WEF Agency propose un éventail de prestations numériques, bureautiques, graphiques et audiovisuelles. Le site rassemble ces services pour vous aider à découvrir l’offre et à préparer votre demande.</p>
      </section>
      <section className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Domaines de services">
        {areas.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={22} /></span><h2 className="mt-4 font-bold text-slate-900">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}
      </section>
      <div className="mt-10 text-center"><Link to="/services" className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800">Voir les services <ArrowRight size={17} /></Link></div>
    </main>
  )
}

export default About
