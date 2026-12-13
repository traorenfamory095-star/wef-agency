import { Link } from "react-router-dom"
import { ArrowRight, Award, BriefcaseBusiness, CheckCircle2, MessageSquare, ShieldCheck, Sparkles, Users, Zap } from "lucide-react"

const values = [
  { icon: Award, title: "Professionnalisme", description: "Une rigueur méthodologique sans compromis, de l'écoute du besoin à la livraison finale." },
  { icon: Zap, title: "Innovation", description: "L'utilisation continue d'outils modernes et de technologies éprouvées pour devancer les tendances." },
  { icon: CheckCircle2, title: "Qualité", description: "Une attention portée aux détails, de l'impression aux performances de chargement web." },
  { icon: Users, title: "Accompagnement", description: "Un interlocuteur qui vous conseille avec pédagogie et réactivité à chaque étape." },
  { icon: ShieldCheck, title: "Fiabilité", description: "Le respect des délais annoncés et la transparence sur les tarifications." },
]

const teamMembers = [
  { name: "Victor", role: "Solutions numériques & développement", photo: "/victor.jpeg" },
  { name: "Res", role: "Graphisme & communication visuelle", photo: "/res.jpeg" },
  { name: "Mbemba", role: "Bureautique & impression", photo: "/mbemba.jpeg" },
  { name: "Merveil", role: "Audiovisuel & photographie", photo: "/merveil.jpeg" },
  { name: "Caleb", role: "Équipe WEF Agency", photo: "/caleb.jpeg" },
  { name: "Dieu", role: "Équipe WEF Agency", photo: "/dieu.jpeg" },
  { name: "Djeff", role: "Équipe WEF Agency", photo: "/DJEFF.jpeg" },
  { name: "Beverly", role: "Équipe WEF Agency", photo: "/beverly.jpeg" },
  { name: "Haba", role: "Équipe WEF Agency", photo: "/haba.jpeg", objectPosition: "top" },
  { name: "Medy", role: "Équipe WEF Agency", photo: "/medy.jpeg" },
  { name: "Nathan", role: "Équipe WEF Agency", photo: "/nathan.jpeg" },
  { name: "Serge", role: "Équipe WEF Agency", photo: "/serge.jpeg" },
]

function About() {
  return <main className="space-y-16 py-8 sm:space-y-20 sm:py-12">
    <section className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700"><Sparkles className="h-3.5 w-3.5"/><span>Institutionnel & Vision</span></div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">À propos de WEF Agency</h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">WebIprint_Efocréa Agency — des compétences bureautiques, graphiques, numériques et audiovisuelles réunies pour accompagner vos projets.</p>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600"><BriefcaseBusiness className="h-4 w-4"/><span>Présentation de l'agence</span></div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Des expertises réunies au service de vos besoins</h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-700">
              <p>WEF Agency propose un ensemble de services bureautiques, graphiques, audiovisuels, numériques et de personnalisation.</p>
              <p>Cette offre permet aux particuliers, aux professionnels et aux organisations de découvrir les prestations de l'agence et de la contacter selon leurs besoins.</p>
            </div>
          </div>
          <div className="lg:col-span-5"><div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md"><img src="/wef-page.jpeg" alt="Présentation d'une formation au sein de WEF Agency" className="h-72 w-full object-cover sm:h-80" loading="lazy"/></div></div>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-8 md:grid-cols-2">
        <article className="relative overflow-hidden rounded-3xl bg-blue-600 p-8 text-white shadow-lg sm:p-10">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10"><Users className="h-6 w-6"/></div>
          <h2 className="mb-4 text-2xl font-extrabold">Notre accompagnement</h2>
          <p className="text-base leading-relaxed text-blue-100">Chaque demande commence par l'écoute de votre besoin. L'équipe vous oriente vers les services adaptés et vous accompagne dans la concrétisation de votre projet.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-8 text-white shadow-lg sm:p-10">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-blue-400"><CheckCircle2 className="h-6 w-6"/></div>
          <h2 className="mb-4 text-2xl font-extrabold">Une offre pluridisciplinaire</h2>
          <p className="text-base leading-relaxed text-slate-300">Les prestations couvrent plusieurs domaines afin de répondre à des besoins variés, de la mise en forme de documents à la création numérique et audiovisuelle.</p>
        </article>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">Principes fondateurs</span>
        <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">Nos valeurs</h2>
        <p className="mt-2 text-sm text-slate-600">Les principes qui guident notre approche et l'accompagnement de vos projets.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">{values.map(({ icon: Icon, title, description }) => <article key={title} className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm transition-all hover:border-blue-300 hover:shadow-md"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon className="h-6 w-6"/></span><h3 className="mb-2 text-base font-bold text-slate-900">{title}</h3><p className="text-xs leading-relaxed text-slate-600">{description}</p></article>)}</div>
    </section>

    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600"><Users className="h-3.5 w-3.5"/><span>Équipe & accompagnement</span></div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Notre équipe</h2>
        <p className="mt-2 text-sm text-slate-600">Une équipe à votre écoute pour vous accompagner dans vos projets.</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">{teamMembers.map(member => <article key={member.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm transition-all hover:shadow-md">
        <div className="h-64 overflow-hidden bg-slate-100"><img src={member.photo} alt={`Portrait de ${member.name}, ${member.role}`} className="h-full w-full object-cover" style={{ objectPosition: member.objectPosition || "center" }} loading="lazy"/></div>
        <div className="p-5"><h3 className="mb-1 text-base font-bold text-slate-900">{member.name}</h3><p className="text-xs font-semibold leading-relaxed text-blue-600">{member.role}</p></div>
      </article>)}</div>
      <section className="relative mt-12 overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-center text-white sm:px-10 sm:py-16">
        <div className="pointer-events-none absolute inset-0 opacity-10"><div className="absolute right-1/4 top-0 h-72 w-72 rounded-full bg-blue-500 blur-3xl"/><div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-indigo-500 blur-3xl"/></div>
        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400"><Sparkles className="h-3.5 w-3.5"/><span>Accompagnement d'excellence</span></div>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Vous avez un projet ? <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">Parlons-en.</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">Expliquez-nous votre besoin et notre équipe vous accompagnera dans sa réalisation.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0 sm:w-auto"><span>Demander un devis</span><ArrowRight className="h-4 w-4"/></Link>
            <Link to="/contact" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-8 py-3.5 text-base font-semibold text-slate-200 transition-all duration-200 hover:bg-slate-700 hover:text-white sm:w-auto"><MessageSquare className="h-4 w-4 text-slate-400"/><span>Nous contacter</span></Link>
          </div>
        </div>
      </section>
    </section>
  </main>
}

export default About
