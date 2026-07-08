'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  MessageCircle,
  Phone,
  Zap,
  Award,
  ShieldCheck,
  Clock,
} from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/constants'

const reasons = [
  {
    icon: Zap,
    title: 'Lightning-fast turnaround',
    desc: 'Express 24-hour printing on popular formats. We respect your deadlines because missing one is not an option.',
  },
  {
    icon: Award,
    title: 'Premium print quality',
    desc: 'Industrial-grade large-format printers and colour-calibrated workflow deliver crisp, vibrant output every single time.',
  },
  {
    icon: ShieldCheck,
    title: 'Durable, weatherproof materials',
    desc: 'UV-resistant inks and outdoor-rated substrates mean your signage and billboards stay bold for years, not weeks.',
  },
  {
    icon: Clock,
    title: 'End-to-end project handling',
    desc: 'Design, proofing, production, and installation. One team, one point of contact, zero hand-off friction.',
  },
]

function ReasonRow({
  reason,
  index,
}: {
  reason: (typeof reasons)[number]
  index: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = reason.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#B83500] hover:bg-[#C94500] border border-[#FF8C42]/35 transition-all rounded-2xl p-5 sm:p-6 flex items-start gap-4 sm:gap-5 group shadow-md shadow-black/20"
    >
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6B00]/30 to-[#FFA500]/10 border border-[#FF8C42]/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-[#FF8C42]" />
      </div>
      <div className="flex-1">
        <h3 className="font-display font-semibold text-white text-lg mb-1.5">
          {reason.title}
        </h3>
        <p className="text-sm text-white/85 leading-relaxed">{reason.desc}</p>
      </div>
      <div className="font-display font-bold text-2xl text-white/10 group-hover:text-[#FF6B00]/40 transition-colors">
        0{index + 1}
      </div>
    </motion.div>
  )
}

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF8C42]" />
              <span className="text-xs font-medium tracking-wider uppercase text-white/85">
                Why Choose Us
              </span>
            </div>
            <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-[1.05]">
              Built for brands that
              <br />
              <span className="text-gradient-orange">refuse to blend in.</span>
            </h2>
            <p className="mt-5 text-white/65 text-base sm:text-lg leading-relaxed">
              CrownPrince Designs pairs commercial-grade equipment with a
              brand-first design sensibility. The result: print work that
              doesn&apos;t just arrive on time, it arrives looking like it
              cost twice what you paid.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { value: '500+', label: 'Projects delivered' },
                { value: '24h', label: 'Express turnaround' },
                { value: '100%', label: 'In-house production' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#B83500] border border-[#FF8C42]/35 rounded-xl px-3 py-4 text-center"
                >
                  <div className="font-display font-bold text-2xl sm:text-3xl text-gradient-orange">
                    {stat.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-white/75 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-4">
            {reasons.map((reason, idx) => (
              <ReasonRow key={reason.title} reason={reason} index={idx} />
            ))}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-orange rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 mt-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#25D366] flex items-center justify-center flex-shrink-0 glow-whatsapp">
                <MessageCircle className="w-6 h-6 text-white" fill="white" />
              </div>
              <div className="flex-1">
                <h4 className="font-display font-semibold text-white text-lg">
                  Talk to a real designer, not a chatbot.
                </h4>
                <p className="text-sm text-white/70 mt-1">
                  Get a free quote and design consultation on WhatsApp. We reply within minutes.
                </p>
              </div>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#150103] hover:bg-white/90 transition-colors px-5 py-2.5 font-semibold text-sm whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                Get quote
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
