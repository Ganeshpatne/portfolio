import { motion } from 'framer-motion'
import { education, profile } from '../data'
import SectionTitle from './SectionTitle'

const stats = [
  { value: '1+', label: 'year of research' },
  { value: '3', label: 'roles in industry & research' },
]

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-6 px-6 py-14 md:px-10 md:py-20">
      <SectionTitle>About me</SectionTitle>

      <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.figure
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <img
            src={profile.photo}
            alt="Portrait of Ganesh Patne"
            width={1000}
            height={1333}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover object-top"
          />
        </motion.figure>

        <div className="lg:col-span-7">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="hero-heading text-3xl font-bold uppercase leading-[1.05] md:text-5xl"
          >
            I build AI that holds up in production.
          </motion.h3>

          <div className="mt-8 max-w-2xl space-y-5 text-lg font-light leading-relaxed text-ink/75">
            <p>{profile.intro}</p>
            <p>
              Most recently I was an AI/Backend intern at Home First Finance, working on document intelligence and
              RAG search in production. Alongside engineering I do applied AI research: formal optimization for
              GeoAI, network analysis for governance, and Responsible AI evaluation.
            </p>
            <p>{profile.status}</p>
          </div>

          <ul className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-line/10 pt-8">
            {stats.map((stat) => (
              <li key={stat.label}>
                <p className="hero-heading text-3xl font-bold md:text-5xl">{stat.value}</p>
                <p className="mt-1 text-sm text-ink/60 md:text-base">{stat.label}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-sm font-medium uppercase tracking-wider text-ink/60 md:text-base">
            Education
          </h3>
          <ul className="mt-4 max-w-2xl divide-y divide-line/10">
            {education.map((item) => (
              <li key={item.school} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="text-lg font-medium text-ink">{item.school}</p>
                  <p className="text-sm text-ink/50">{item.period}</p>
                </div>
                <p className="font-light text-ink/65">
                  {item.degree}, {item.place}
                </p>
                {item.note && <p className="mt-2 text-sm font-light text-ink/50">{item.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
