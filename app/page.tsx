import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Highlights from "@/components/highlights"
import WhoCanAttend from "@/components/who-can-attend"
import Speakers from "@/components/speakers"
import Timeline from "@/components/timeline"
import Registration from "@/components/registration"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import ParticleBackground from "@/components/particle-background"

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] relative overflow-hidden">
      <ParticleBackground />
      <Navbar />
      <Hero />
      <About />
      <Highlights />
      <WhoCanAttend />
      <Speakers />
      <Timeline />
      <Registration />
      <Contact />
      <Footer />
    </main>
  )
}
