import { Footer, Navbar } from '@/components/layout'
import { HeroSection } from '@/sections'

/**
 * Root application assembling layout chrome and portfolio sections.
 */
export function App() {
  return (
    <div className="min-h-screen bg-base text-primary">
      <Navbar />
      <main>
        <HeroSection />
        <div id="profile" />
        <div id="projects" />
        <div id="skills" />
        <div id="contact" />
      </main>
      <Footer />
    </div>
  )
}

export default App
