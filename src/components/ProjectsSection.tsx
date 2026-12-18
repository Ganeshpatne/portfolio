import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data'
import SectionTitle from './SectionTitle'

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-6 px-6 py-14 md:px-10 md:py-20">
      <SectionTitle aside="Two systems I designed and built end to end.">
        Selected
        <br />
        projects
      </SectionTitle>

      <ul className="mt-12 space-y-20 md:space-y-24">
        {projects.map((project, i) => (
          <motion.li
            key={project.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className={`overflow-hidden rounded-[1.75rem] lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img
                src={project.image}
                alt={project.alt}
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm text-ink/50">0{i + 1}</p>
              <h3 className="mt-3 text-3xl font-semibold uppercase leading-tight tracking-wide text-ink md:text-4xl">
                {project.name}
              </h3>
              <p className="hero-heading mt-2 text-lg font-medium">{project.tagline}</p>
              <p className="mt-5 font-light leading-relaxed text-ink/75">{project.description}</p>

              <ul className="mt-6 space-y-3 border-t border-line/10 pt-6">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-3 font-light text-ink/80">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-full border border-line/15 px-3 py-1 text-sm text-ink/70">
                    {tech}
                  </li>
                ))}
              </ul>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="group/link mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 font-medium uppercase tracking-wider text-page transition-opacity duration-200 hover:opacity-85"
              >
                Code on GitHub
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </a>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
