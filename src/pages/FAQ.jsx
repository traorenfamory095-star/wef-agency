import { useState } from "react"
import { ChevronDown, HelpCircle } from "lucide-react"

const faqs = [
  { question: "Quels services propose WEF Agency ?", answer: "L’agence présente des prestations bureautiques, graphiques, audiovisuelles, numériques, de personnalisation, d’installation et de formation. Consultez la page Services pour le catalogue." },
  { question: "Où trouver les tarifs ?", answer: "Les tarifs sont indiqués sur les services lorsqu’ils sont disponibles. Pour une prestation sans tarif affiché, contactez WEF Agency afin de demander des précisions." },
  { question: "Comment consulter les formations ?", answer: "La page Formations rassemble les modules présentés par l’agence. Ouvrez une fiche pour consulter les détails disponibles." },
  { question: "Comment découvrir les réalisations ?", answer: "Les réalisations seront ajoutées à la galerie au fur et à mesure que les visuels et descriptions seront confirmés par l’équipe." },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <main className="mx-auto min-h-[55vh] max-w-3xl px-4 py-14 sm:px-6">
      <header className="mb-10 text-center"><HelpCircle className="mx-auto h-11 w-11 text-blue-700" /><p className="mt-4 text-sm font-bold uppercase tracking-widest text-blue-700">Besoin d’aide ?</p><h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Foire aux questions</h1><p className="mt-3 text-slate-600">Réponses aux questions fréquentes sur les services présentés.</p></header>
      <div className="space-y-3">{faqs.map((faq, index) => {
        const isOpen = openIndex === index
        const answerId = `faq-answer-${index}`
        return <section key={faq.question} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><h2><button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(isOpen ? null : index)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-800 hover:text-blue-700"><span>{faq.question}</span><ChevronDown className={`h-5 w-5 shrink-0 text-blue-700 transition-transform ${isOpen ? "rotate-180" : ""}`} /></button></h2>{isOpen && <p id={answerId} className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">{faq.answer}</p>}</section>
      })}</div>
    </main>
  )
}

export default FAQ
