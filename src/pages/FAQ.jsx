import { useMemo, useState } from "react"
import { ArrowRight, ChevronDown, ChevronUp, HelpCircle, MessageCircle, MessageSquare, Search, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"

const faqs = [
  { id: "faq-1", category: "tarifs", question: "Comment sont établis les devis et les tarifs chez WEF Agency ?", answer: "Chaque projet bénéficie d'une estimation transparente. Selon la prestation, nous appliquons soit des forfaits clairs (ex. : packs logos, forfaits d'assistance), soit un calcul au volume pour les impressions, soit un devis sur mesure pour les projets web ou audiovisuels complexes. Nos devis détaillent chaque poste de coût sans frais cachés." },
  { id: "faq-2", category: "services", question: "Peut-on combiner plusieurs services dans un même contrat ?", answer: "Absolument ! C'est l'une des forces de WEF Agency. Vous pouvez par exemple commander la création de votre logo, l'impression de vos cartes de visite et la conception de votre site web auprès d'un seul interlocuteur, avec une tarification préférentielle « Pack Global »." },
  { id: "faq-3", category: "delais", question: "Quels sont les délais moyens de réalisation ?", answer: "Les impressions simples sont réalisées en 24 h à 72 h. Une création de logo ou de charte graphique demande en moyenne 3 à 7 jours ouvrés. La conception d'un site web vitrine s'étale généralement sur 2 à 4 semaines. Un calendrier précis avec des jalons est validé ensemble avant le démarrage." },
  { id: "faq-4", category: "formations", question: "Comment se déroulent les formations professionnelles ?", answer: "Nos formations se déroulent en présentiel dans nos locaux à Abidjan ou en session intra-entreprise. Elles sont axées sur la pratique, avec des effectifs réduits pour garantir un suivi individuel. Une attestation de fin de formation est remise à chaque participant." },
  { id: "faq-5", category: "contact", question: "Comment faire une demande de devis urgente ?", answer: "Pour toute urgence, vous pouvez remplir le formulaire de devis sur notre site en précisant votre besoin, ou nous joindre directement sur notre ligne WhatsApp professionnelle au +225 07 88 99 00 11." },
  { id: "faq-6", category: "services", question: "Proposez-vous un Bon à Tirer (BAT) avant l'impression définitive ?", answer: "Oui. Aucun document n'est envoyé en tirage final sans votre validation explicite d'un Bon à Tirer (BAT) numérique ou physique. Cela vous permet de vérifier les textes, les couleurs et la disposition avant impression." },
  { id: "faq-7", category: "contact", question: "Quelles sont les modalités de paiement acceptées ?", answer: "Les modalités de paiement sont précisées dans le devis selon la prestation. Contactez l'équipe pour obtenir les options applicables à votre projet." },
]

const categories = [
  { id: "all", label: "Toutes les questions" },
  { id: "tarifs", label: "Tarifs & Devis" },
  { id: "services", label: "Services & BAT" },
  { id: "delais", label: "Délais de livraison" },
  { id: "formations", label: "Formations" },
  { id: "contact", label: "Paiement & Contact" },
]

function FAQ() {
  const [openIds, setOpenIds] = useState(["faq-1", "faq-2"])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredFaqs = useMemo(() => faqs.filter(faq => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory
    const search = searchTerm.trim().toLocaleLowerCase("fr")
    const matchesSearch = !search || faq.question.toLocaleLowerCase("fr").includes(search) || faq.answer.toLocaleLowerCase("fr").includes(search)
    return matchesCategory && matchesSearch
  }), [searchTerm, selectedCategory])

  const toggleFaq = id => setOpenIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])

  return <main className="space-y-16 py-8 sm:py-12">
    <section className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700"><HelpCircle className="h-3.5 w-3.5"/><span>Foire Aux Questions</span></div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">Questions Fréquentes</h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">Retrouvez les réponses claires sur le fonctionnement de nos services, nos devis, les modalités de Bon à Tirer (BAT), nos formations et les délais de livraison.</p>
      </div>

      <div className="mx-auto mt-8 max-w-2xl space-y-4">
        <div className="relative"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"/><input type="search" value={searchTerm} onChange={event => setSearchTerm(event.target.value)} placeholder="Rechercher une question (ex. : devis, BAT, délais, paiement)..." aria-label="Rechercher une question" className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/></div>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2" aria-label="Filtrer les questions par thème">{categories.map(category => <button key={category.id} type="button" aria-pressed={selectedCategory === category.id} onClick={() => setSelectedCategory(category.id)} className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${selectedCategory === category.id ? "bg-blue-600 text-white shadow-sm" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>{category.label}</button>)}</div>
      </div>
    </section>

    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8" aria-label="Questions fréquentes">
      <div className="space-y-4">{filteredFaqs.map(faq => {
        const isOpen = openIds.includes(faq.id)
        const answerId = `${faq.id}-answer`
        return <article key={faq.id} className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all">
          <h2><button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => toggleFaq(faq.id)} className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-slate-50/70 focus:outline-none sm:p-6"><span className="text-base font-bold text-slate-900 sm:text-lg">{faq.question}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">{isOpen ? <ChevronUp className="h-4 w-4"/> : <ChevronDown className="h-4 w-4"/>}</span></button></h2>
          {isOpen && <div id={answerId} className="mt-2 border-t border-slate-100 px-5 pb-6 pt-4 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">{faq.answer}</div>}
        </article>
      })}</div>
      {filteredFaqs.length === 0 && <div className="rounded-2xl border border-slate-200 bg-white p-6 py-12 text-center"><p className="text-sm text-slate-500">Aucune question ne correspond à votre recherche.</p><button type="button" onClick={() => { setSearchTerm(""); setSelectedCategory("all") }} className="mt-3 text-xs font-semibold text-blue-600 hover:underline">Réinitialiser les filtres</button></div>}

      <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-6 text-center sm:flex-row sm:p-8 sm:text-left"><div className="space-y-1"><h2 className="text-base font-bold text-blue-900">Vous avez une question spécifique ?</h2><p className="text-xs text-blue-700 sm:text-sm">Notre équipe vous répond sur WhatsApp ou par e-mail.</p></div><Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:bg-blue-500">Poser ma question à l'équipe <MessageCircle className="h-4 w-4"/></Link></div>
    </section>

    <section className="relative overflow-hidden bg-slate-900 py-16 text-white md:py-20"><div className="pointer-events-none absolute inset-0 opacity-10"><div className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-blue-500 blur-3xl"/><div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-indigo-500 blur-3xl"/></div><div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400"><Sparkles className="h-3.5 w-3.5"/><span>Accompagnement d'excellence</span></div><h2 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">Vous avez un projet ? <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">Parlons-en.</span></h2><p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">Expliquez-nous votre besoin et notre équipe vous accompagnera dans sa réalisation.</p><div className="flex flex-col items-center justify-center gap-4 sm:flex-row"><Link to="/contact" className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:translate-y-0 sm:w-auto"><span>Demander un devis</span><ArrowRight className="h-4 w-4"/></Link><Link to="/contact" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-8 py-3.5 text-base font-semibold text-slate-200 transition-all duration-200 hover:bg-slate-700 hover:text-white sm:w-auto"><MessageSquare className="h-4 w-4 text-slate-400"/><span>Nous contacter</span></Link></div></div></section>
  </main>
}

export default FAQ
