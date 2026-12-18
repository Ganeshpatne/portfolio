import { MotionConfig } from 'framer-motion'
import HeroSection from './components/HeroSection'
import MarqueeSection from './components/MarqueeSection'
import AboutSection from './components/AboutSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import ResearchSection from './components/ResearchSection'
import SkillsSection from './components/SkillsSection'
import ContactSection from './components/ContactSection'
import ThemeToggle from './components/ThemeToggle'

export default function App() {
  return (
    // reducedMotion="user" turns off transform animations for people who ask for less motion
    <MotionConfig reducedMotion="user">
      <main className="bg-page transition-colors duration-300 motion-reduce:transition-none" style={{ overflowX: 'clip' }}>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ResearchSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <ThemeToggle />
    </MotionConfig>
  )
}
