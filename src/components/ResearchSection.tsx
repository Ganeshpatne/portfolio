import { motion } from 'framer-motion'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { research } from '../data'
import SectionTitle from './SectionTitle'

export default function ResearchSection() {
  return (
    <section id="research" className="scroll-mt-6 px-6 py-14 md:px-10 md:py-20">
      <SectionTitle aside={research.intro}>Research</SectionTitle>

      <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {research.items.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="flex flex-col rounded-[1.75rem] border border-line/10 bg-line/[0.02] p-7 transition-colors duration-300 hover:border-line/25 md:p-8"
          >
            <p className="text-sm text-ink/55">{item.badge}</p>
            <h3 className="mt-4 text-xl font-semibold uppercase leading-snug tracking-wide text-ink md:text-2xl">
              {item.title}
            </h3>
            <p className="mt-4 font-light leading-relaxed text-ink/70">{item.description}</p>

            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1 self-start text-ink underline decoration-line/30 underline-offset-4 hover:decoration-line"
              >
                {item.linkLabel}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}

            <p className="mt-auto pt-6 text-sm font-light text-ink/50">{item.tags.join(', ')}</p>
          </motion.li>
        ))}
      </ul>

      <div className="mt-20 grid gap-10 md:grid-cols-2">
        {research.visuals.map((visual) => (
          <figure key={visual.title}>
            {/* The figures are dense, so clicking opens the full-size image in a new tab */}
            <a
              href={visual.image}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-[1.75rem] bg-white"
            >
              <img
                src={visual.image}
                alt={visual.title}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
              />
              <span className="absolute right-4 top-4 rounded-full bg-page/75 p-2.5 text-ink">
                <Maximize2 aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only">Open full size</span>
              </span>
            </a>
            <figcaption className="mt-5">
              <p className="text-sm text-ink/55">{visual.tag}</p>
              <p className="mt-2 text-xl font-semibold uppercase tracking-wide text-ink">{visual.title}</p>
              <p className="mt-2 font-light leading-relaxed text-ink/70">{visual.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
