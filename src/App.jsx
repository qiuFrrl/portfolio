import { Footer, Navbar } from '@/components/layout'
import {
  HeroSection,
  ProfileSection,
  ProjectsSection,
  SkillsSection,
} from '@/sections'

/**
 * Root application assembling layout chrome and portfolio sections.
 */
export function App() {
  return (
    <div className="min-h-screen bg-base text-primary">
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <ProjectsSection />
        <SkillsSection />
        <div id="contact" />
      </main>
      <Footer />
    </div>
  )
}

export default App
