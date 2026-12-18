import { Asterisk } from 'lucide-react'

const items = [
  'LLM & RAG pipelines',
  'Fraud & risk ML',
  'Python backends',
  'Applied AI research',
  'FastAPI',
  'Django',
  'LangGraph',
  'PyTorch',
  'pgvector',
  'Docker',
]

export default function MarqueeSection() {
  return (
    <section aria-label="What I work on" className="marquee overflow-hidden border-y border-line/10 py-6 md:py-9">
      {/* Screen readers get the plain list once; the moving copy is hidden from them */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div aria-hidden="true" className="marquee-track flex w-max">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
            <span className="hero-heading whitespace-nowrap text-3xl font-semibold uppercase md:text-6xl">
              {item}
            </span>
            <Asterisk className="h-6 w-6 shrink-0 text-accent md:h-10 md:w-10" strokeWidth={1.5} />
          </div>
        ))}
      </div>
    </section>
  )
}
