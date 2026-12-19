import { Footer, Navbar } from '@/components/layout'
import { Analytics } from '@vercel/analytics/react'
import {
  ContactSection,
  HeroSection,
  LabsSection,
  ProfileSection,
  ProjectsSection,
  SkillsSection,
} from '@/sections'

/**
 * Root application assembling layout chrome and portfolio sections.
 */
export function App() {
  return (
    <div className="min-h-screen bg-obsidian text-primary">
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <ProjectsSection />
        <LabsSection />
        <SkillsSection />
        <ContactSection />
        <Analytics />
      </main>
      <Footer />
    </div>
  )
}

export default App
