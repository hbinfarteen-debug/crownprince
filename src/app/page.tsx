import Navbar from "@/components/landing/Navbar"
import Hero from "@/components/landing/Hero"
import KineticMarquee from "@/components/landing/KineticMarquee"
import Footer from "@/components/landing/Footer"
import DynamicSections from "@/components/landing/DynamicSections"

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#8B0000]">
      <div className="pointer-events-none fixed inset-0 -z-50">
        <div className="absolute inset-0 bg-gradient-to-b from-[#9B0000] via-[#8B0000] to-[#7A0000]" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#FF6B00]/20 blur-[180px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#FFA500]/10 blur-[160px]" />
      </div>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <KineticMarquee />
        <DynamicSections />
      </main>
      <Footer />
    </div>
  )
}
