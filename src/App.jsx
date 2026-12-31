import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import ShowcaseGrid from './components/ShowcaseGrid'
import SkillsFooter from './components/SkillsFooter'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain-overlay min-h-screen flex flex-col bg-[#f4f4f2] text-[#1c1c1c]">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <AboutSection />
          <ShowcaseGrid />
        </main>
        <SkillsFooter />
      </div>
    </MotionConfig>
  )
}
