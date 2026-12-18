import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { experience } from '../data'
import SectionTitle from './SectionTitle'

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-6 px-6 py-14 md:px-10 md:py-20">
      <SectionTitle aside="Production AI in financial services, applied research and analytics.">
        Experience
      </SectionTitle>

      <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {experience.map((job, i) => (
          <motion.li
            key={job.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="flex flex-col rounded-[1.75rem] border border-line/10 bg-line/[0.02] p-7 transition-colors duration-300 hover:border-line/25 md:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-ink/55">
              <span>{job.period}</span>
              <span>{job.location}</span>
            </div>

            <h3 className="mt-6 text-2xl font-semibold uppercase leading-tight tracking-wide text-ink">
              {job.role}
            </h3>
            <p className="hero-heading mt-1 text-lg font-medium">{job.company}</p>
            <p className="mt-4 font-light text-ink/70">{job.summary}</p>

            <ul className="mt-6 space-y-2.5 border-t border-line/10 pt-6">
              {job.highlights.map((item) => (
                <li key={item.title} className="flex items-start gap-3 font-light text-ink/85">
                  <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  {item.title}
                </li>
              ))}
            </ul>

            <details className="group/details mt-5">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded text-sm font-medium uppercase tracking-wider text-ink hover:opacity-70 [&::-webkit-details-marker]:hidden">
                Details
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-open/details:rotate-180"
                />
              </summary>
              <ul className="mt-4 space-y-4">
                {job.highlights.map((item) => (
                  <li key={item.title} className="text-[15px] font-light leading-relaxed text-ink/70">
                    <span className="font-medium text-ink">{item.title}. </span>
                    {item.text}
                    {item.link && (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-1 inline-flex items-center gap-0.5 text-ink underline decoration-line/30 underline-offset-4 hover:decoration-line"
                      >
                        {item.link.label}
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </details>

            <p className="mt-auto pt-6 text-sm font-light text-ink/50">{job.stack.join(', ')}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
