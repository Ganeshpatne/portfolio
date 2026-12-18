import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
]

const letters = 'Ganesh'.split('')

export default function HeroSection() {
  return (
    <section className="relative flex min-h-svh flex-col" style={{ overflowX: 'clip' }}>
      <nav aria-label="Main" className="relative z-30 flex justify-between px-6 pt-6 md:px-10 md:pt-8">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium uppercase tracking-wider text-ink transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex flex-1 flex-col justify-center px-6 pb-14 pt-12 md:px-10 md:pb-[7vh] md:pt-[6vh]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-sm font-medium uppercase tracking-wider text-ink/60 md:text-base"
        >
          AI/ML engineer and applied AI researcher, Mumbai
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-5 max-w-5xl text-balance text-3xl font-light leading-[1.15] text-ink md:text-5xl lg:text-[min(3.5rem,6.6vh)]"
        >
          I build production AI/LLM pipelines and Python backends, and do applied AI research.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium uppercase tracking-wider text-page transition-opacity duration-200 hover:opacity-85"
          >
            Get in touch
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#projects"
            className="text-sm font-medium uppercase tracking-wider text-ink underline decoration-line/30 underline-offset-8 transition-colors hover:decoration-line"
          >
            See my projects
          </a>
          <a
            href="#research"
            className="text-sm font-medium uppercase tracking-wider text-ink underline decoration-line/30 underline-offset-8 transition-colors hover:decoration-line"
          >
            See my research
          </a>
        </motion.div>
      </div>

      <div className="mx-auto w-fit">
        <h1 aria-label={`Hello, I'm ${profile.name}, AI/ML engineer and applied AI researcher`}>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-2 block text-[6vw] font-light leading-none text-ink md:mb-4 md:text-[min(3vw,6.5vh)]"
          >
            Hello, I'm
          </motion.span>
          <span
            aria-hidden="true"
            className="flex select-none overflow-hidden text-[23vw] font-black uppercase leading-[0.8] tracking-[-0.04em] md:text-[min(23vw,42vh)]"
          >
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.07 }}
                className="hero-heading inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </h1>
      </div>
    </section>
  )
}
