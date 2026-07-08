'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  MessageCircle,
  ArrowRight,
  Sparkles,
  Signpost,
  Image as ImageIcon,
  Megaphone,
  Printer,
} from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/constants'

const services = [
  {
    icon: Signpost,
    title: 'Exhibition Stands',
    desc: 'Show-stopping booths and expo installations engineered to make your brand the centre of attention.',
    tag: 'Custom builds',
  },
  {
    icon: ImageIcon,
    title: 'Billboards',
    desc: 'High-impact large-format billboards that turn every commute into a brand impression.',
    tag: 'Large format',
  },
  {
    icon: Megaphone,
    title: 'Signage',
    desc: 'Indoor & outdoor signage, channel letters, light boxes, 3D logos, built to last and shine.',
    tag: 'Indoor + outdoor',
  },
  {
    icon: Printer,
    title: 'Banners & Many More',
    desc: 'Roll-up banners, vinyl, vehicle branding, flyers, business cards. If it prints, we supply it.',
    tag: 'Full range',
  },
]

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number]
  index: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.04 }}
      className="group relative bg-[#B83500] hover:bg-[#C94500] border border-[#FF8C42]/35 rounded-2xl p-6 transition-all duration-300 cursor-pointer shadow-lg shadow-black/20"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#FF6B00]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-md" />

      <div className="relative mb-5">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6B00]/25 to-[#FFA500]/10 border border-[#FF8C42]/30 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
          <Icon className="w-7 h-7 text-[#FF8C42]" />
        </div>
        <span className="absolute top-0 right-0 text-[10px] uppercase tracking-wider text-white/40 font-medium">
          0{index + 1}
        </span>
      </div>

      <h3 className="font-display font-bold text-xl text-white mb-2">
        {service.title}
      </h3>

      <p className="text-sm text-white/85 leading-relaxed mb-4">
        {service.desc}
      </p>

      <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#FF8C42] font-medium glass-orange rounded-full px-3 py-1">
        <span className="w-1 h-1 rounded-full bg-[#FF6B00]" />
        {service.tag}
      </div>

      <div className="mt-5 flex items-center gap-1.5 text-xs text-white/60 group-hover:text-[#FFD080] transition-colors">
        <span>Enquire</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#FF6B00]/8 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#FF8C42]" />
            <span className="text-xs font-medium tracking-wider uppercase text-white/70">
              Our Services
            </span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight">
            What We{' '}
            <span className="text-gradient-orange">Print & Supply</span>
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            className="mx-auto mt-4 h-1.5 w-40 sm:w-56 origin-left rounded-full bg-gradient-to-r from-[#FF6B00] via-[#FFA500] to-transparent"
          />
          <p className="mt-5 max-w-2xl mx-auto text-white/65 text-base sm:text-lg">
            From a single roll-up banner to a full exhibition takeover,  we
            design, print, and supply it all with obsessive attention to detail.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((service, idx) => (
            <ServiceCard key={service.title} service={service} index={idx} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-white/60 text-sm sm:text-base mb-4">
            Need something specific? We probably do that too.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1FB855] transition-colors px-6 py-3 text-white font-semibold text-sm sm:text-base shadow-lg glow-whatsapp"
          >
            <MessageCircle className="w-4 h-4" />
            Ask us on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
