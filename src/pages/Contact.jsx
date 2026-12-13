import { useState } from "react"
import { Mail, MessageSquareText } from "lucide-react"

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Demande de ${formData.get("name")}`
    const body = `Nom : ${formData.get("name")}\nE-mail : ${formData.get("email")}\n\nDemande :\n${formData.get("message")}`
    if (contactEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return
    }
    setSubmitted(true)
  }

  return (
    <main className="mx-auto min-h-[55vh] max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-2xl">
        <div className="text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><MessageSquareText /></span><p className="mt-4 text-sm font-bold uppercase tracking-widest text-blue-700">Contact</p><h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Parlons de votre projet</h1><p className="mt-3 text-slate-600">Décrivez votre besoin et les prestations qui vous intéressent.</p></div>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <label className="block text-sm font-semibold text-slate-700">Nom<input required name="name" autoComplete="name" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" /></label>
          <label className="block text-sm font-semibold text-slate-700">Adresse e-mail<input required type="email" name="email" autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" /></label>
          <label className="block text-sm font-semibold text-slate-700">Votre demande<textarea required name="message" rows="5" className="mt-2 w-full resize-y rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" /></label>
          <button className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800" type="submit">{contactEmail ? "Ouvrir le message" : "Préparer ma demande"}</button>
          {submitted && <p role="status" className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900"><Mail className="mr-2 inline h-4 w-4" />L’envoi n’est pas encore configuré. Ajoutez l’adresse officielle dans la variable <code>VITE_CONTACT_EMAIL</code> pour ouvrir un message prérempli dans le logiciel de messagerie du visiteur.</p>}
        </form>
      </section>
    </main>
  )
}

export default Contact
