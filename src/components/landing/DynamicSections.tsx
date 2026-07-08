'use client'

import Services from "@/components/landing/Services"
import WhyChooseUs from "@/components/landing/WhyChooseUs"
import FinalCTA from "@/components/landing/FinalCTA"
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp"

export default function DynamicSections() {
  return (
    <>
      <Services />
      <WhyChooseUs />
      <FinalCTA />
      <FloatingWhatsApp />
    </>
  )
}
