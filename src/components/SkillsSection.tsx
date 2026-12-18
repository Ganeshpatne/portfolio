import { ArrowUpRight } from 'lucide-react'
import { certifications, skills } from '../data'
import SectionTitle from './SectionTitle'

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-6 px-6 py-14 md:px-10 md:py-20">
      <SectionTitle>
        Skills &amp;
        <br />
        certifications
      </SectionTitle>

      <dl className="mt-14 divide-y divide-line/10 border-y border-line/10">
        {skills.map((skill) => (
          <div key={skill.group} className="grid gap-2 py-6 md:grid-cols-12 md:gap-8">
            <dt className="text-lg font-semibold uppercase tracking-wide text-ink md:col-span-4">
              {skill.group}
            </dt>
            <dd className="font-light leading-relaxed text-ink/70 md:col-span-8">{skill.items.join(', ')}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-14 grid gap-x-8 gap-y-6 md:grid-cols-2">
        {certifications.map((cert) => (
          <li key={cert.name} className="flex items-start justify-between gap-4 border-b border-line/10 pb-6">
            <div>
              <p className="text-lg font-medium text-ink">{cert.name}</p>
              <p className="font-light text-ink/55">
                {cert.issuer}
                {cert.date && `, ${cert.date}`}
              </p>
            </div>
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-sm uppercase tracking-wider text-ink hover:opacity-70"
              >
                Verify
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only"> {cert.name}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
