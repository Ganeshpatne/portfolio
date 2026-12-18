import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { openTo, profile } from '../data'

const subject = encodeURIComponent(profile.emailSubject)
// Opens the visitor's own mail app (Gmail app, Apple Mail...) with my address in "To"
const mailtoLink = `mailto:${profile.email}?subject=${subject}`
// Opens a new Gmail email addressed to me, in the browser
const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}`

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  // Phones have a mail app, so mailto opens it directly. Many computers have no mail app set up,
  // and there mailto does nothing, so on computers the button opens Gmail in a new tab instead.
  const onPhone = window.matchMedia('(pointer: coarse)').matches

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // some browsers block clipboard access; show the address so it can be copied by hand
      window.prompt('Copy my email address:', profile.email)
    }
  }

  return (
    <section id="contact" className="scroll-mt-6 border-t border-line/10 px-6 pb-28 pt-14 md:px-10 md:pt-20">
      <h2 className="hero-heading text-[15vw] font-black uppercase leading-[0.85] tracking-normal md:text-[12vw]">
        Let's build
        <br />
        together
      </h2>

      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {openTo.map((item) => (
          <li key={item.title} className="rounded-[1.75rem] border border-line/10 bg-line/[0.02] p-7 md:p-8">
            <h3 className="text-2xl font-semibold uppercase tracking-wide text-ink">{item.title}</h3>
            <p className="mt-3 text-lg font-light text-ink/70">{item.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <p className="max-w-md text-lg font-light text-ink/70">
          Whether you're hiring for LLM/RAG pipelines, fraud and risk ML or Python backends, or you need help with a
          research project or a website, send me an email.
          <span className="mt-4 block text-base text-ink/50">Languages: {profile.languages.join(', ')}</span>
        </p>

        <div className="flex flex-col gap-4">
          <a
            href={onPhone ? mailtoLink : gmailLink}
            target={onPhone ? undefined : '_blank'}
            rel={onPhone ? undefined : 'noreferrer'}
            className="inline-flex items-center gap-3 self-start rounded-full bg-ink px-7 py-4 text-lg font-medium text-page transition-opacity duration-200 hover:opacity-85 md:text-xl"
          >
            <Mail aria-hidden="true" className="h-5 w-5" />
            {profile.email}
            {!onPhone && <span className="sr-only"> (opens a new email in Gmail, in a new tab)</span>}
          </a>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 uppercase tracking-wider text-ink underline decoration-line/30 underline-offset-4 hover:decoration-line"
            >
              {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span aria-live="polite" className="sr-only">
              {copied ? 'Email address copied' : ''}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-ink">
            <a href={`tel:${profile.phone}`} className="inline-flex items-center gap-2 hover:opacity-70">
              <Phone aria-hidden="true" className="h-4 w-4" />
              {profile.phone}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 uppercase tracking-wider hover:opacity-70"
            >
              LinkedIn <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 uppercase tracking-wider hover:opacity-70"
            >
              GitHub <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <footer className="mt-24 flex items-center justify-between gap-4 border-t border-line/10 pt-6 text-sm text-ink/50">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#" className="inline-flex shrink-0 items-center gap-1 transition-opacity duration-200 hover:opacity-70">
          Top <ArrowUp aria-hidden="true" className="h-4 w-4" />
        </a>
      </footer>
    </section>
  )
}
