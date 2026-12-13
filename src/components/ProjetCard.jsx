function ProjetCard({ project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {project.image && <img src={project.image} alt={project.title} className="h-52 w-full object-cover" loading="lazy" />}
      <div className="p-5">
        {project.category && <p className="text-xs font-bold uppercase tracking-wider text-blue-700">{project.category}</p>}
        <h2 className="mt-1 text-lg font-bold text-slate-900">{project.title}</h2>
        {project.description && <p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p>}
      </div>
    </article>
  )
}

export default ProjetCard
