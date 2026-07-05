'use client'

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useInView,
} from 'framer-motion'
import {
  MessageCircle,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Award,
  Printer,
  Image as ImageIcon,
  Signpost,
  Megaphone,
  Clock,
  Phone,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react'

const WHATSAPP_NUMBER = '263771077222'
const WHATSAPP_DISPLAY = '+263 771 077 222'
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello CrownPrince Designs! I'd like to discuss a project."
)}`

/* ============================================================
   NAVBAR
============================================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4"
    >
      <nav
        className={`mx-auto max-w-7xl flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-500 ${
          scrolled ? 'glass-strong' : 'glass'
        }`}
      >
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FFA500] flex items-center justify-center shadow-lg shadow-[#FF6B00]/40">
            <span className="font-display font-bold text-white text-lg leading-none">
              C
            </span>
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#FFA500] animate-pulse" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
              CrownPrince
            </span>
            <span className="text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-[#FF8C42] font-medium">
              Designs
            </span>
          </div>
        </a>

        {/* Nav links - desktop */}
        <div className="hidden md:flex items-center gap-7">
          {[
            { label: 'Services', href: '#services' },
            { label: 'Why Us', href: '#why' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-white/80 hover:text-white transition-colors group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B00] to-[#FFA500] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* WhatsApp Chat Now button */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1FB855] transition-colors px-4 sm:px-5 py-2.5 text-white font-semibold text-sm shadow-lg animate-pulse-ring"
        >
          <MessageCircle className="w-4 h-4 fill-white/20" />
          <span className="hidden sm:inline">Chat Now</span>
          <span className="sm:hidden">Chat</span>
        </a>
      </nav>
    </motion.header>
  )
}

/* ============================================================
   KINETIC MARQUEE STRIP
============================================================ */
function KineticMarquee() {
  const items = [
    'EXHIBITION STANDS',
    'BILLBOARDS',
    'SIGNAGE',
    'BANNERS',
    'VEHICLE BRANDING',
    'LARGE FORMAT PRINT',
    'CORPORATE IDENTITY',
    'PROMOTIONAL MATERIAL',
  ]
  const sequence = [...items, ...items]
  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#FF6B00]/10 via-transparent to-[#FF6B00]/10 py-4">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {sequence.map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="font-display font-bold text-xl sm:text-2xl text-white/70 mx-6">
              {item}
            </span>
            <Sparkles className="w-4 h-4 text-[#FF6B00] mx-2" />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================
   HERO SECTION
============================================================ */
function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section
      id="top"
      ref={ref}
      className="relative pt-32 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background ambient glow blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 left-[8%] w-[420px] h-[420px] rounded-full bg-[#FF6B00]/25 blur-[120px]" />
        <div className="absolute top-40 right-[5%] w-[360px] h-[360px] rounded-full bg-[#FFA500]/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-[#FF6B00]/10 blur-[100px]" />
        <div className="absolute inset-0 bg-grid opacity-60" />
      </div>

      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* Left - text content */}
        <motion.div style={{ y: textY }} className="relative z-10">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 glass-orange rounded-full px-4 py-1.5 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]" />
            </span>
            <span className="text-xs font-medium tracking-wide text-[#FFC59B] uppercase">
              Design • Print • Supply
            </span>
          </motion.div>

          {/* Kinetic headline */}
          <h1 className="font-display font-bold leading-[0.95] tracking-tight text-[clamp(2.5rem,7vw,5.5rem)]">
            <KineticWord text="LET US" delay={0.1} />
            <br />
            <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <KineticWord text="Design," delay={0.3} className="text-white" />
              <KineticWord
                text="PRINT"
                delay={0.5}
                className="text-gradient-orange"
              />
              <KineticWord
                text="& SUPPLY"
                delay={0.7}
                className="text-white/90"
              />
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.95 }}
            className="mt-6 text-base sm:text-lg text-white/70 max-w-xl leading-relaxed"
          >
            High-quality exhibition stands, billboards, signage, and banners
            tailored to elevate your brand. From concept to delivery — we make
            your vision impossible to ignore.
          </motion.p>

          {/* Primary CTA - WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.15 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] hover:bg-[#1FB855] transition-all duration-300 px-6 sm:px-8 py-4 sm:py-5 text-white font-display font-bold text-base sm:text-lg glow-whatsapp hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <MessageCircle className="w-6 h-6 fill-white/20 relative z-10" />
              <span className="relative z-10 leading-tight text-left">
                <span className="block text-[11px] sm:text-xs font-medium opacity-90">
                  Message Us on WhatsApp
                </span>
                <span className="block">{WHATSAPP_DISPLAY}</span>
              </span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-2xl glass hover:glass-strong transition-all px-5 py-4 text-white font-medium text-sm sm:text-base"
            >
              Explore Services
              <ChevronDown className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.4 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/55"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FF8C42]" />
              <span>Fast turnaround</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FF8C42]" />
              <span>Pro-grade equipment</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#FF8C42]" />
              <span>Brand-focused design</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right - floating glass card with image */}
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <div className="relative animate-float-drift">
            {/* Main glass card */}
            <div className="relative glass-strong rounded-3xl p-3 sm:p-4">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/hero-printing.jpg"
                  alt="Creative professional working on a printing machine at CrownPrince Designs"
                  className="w-full h-[360px] sm:h-[460px] object-cover"
                />
                {/* Image overlay tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080C]/70 via-transparent to-[#08080C]/20" />

                {/* Floating stat badge - top right */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="absolute top-4 right-4 glass-strong rounded-2xl px-3 py-2.5"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#FF6B00]/20 flex items-center justify-center">
                      <Printer className="w-5 h-5 text-[#FF8C42]" />
                    </div>
                    <div className="leading-tight">
                      <div className="text-[10px] uppercase tracking-wider text-white/60">
                        In-house
                      </div>
                      <div className="text-sm font-semibold text-white">
                        Large Format
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating bottom-left badge */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 }}
                  className="absolute bottom-4 left-4 glass-orange rounded-2xl px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FFA500] flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" fill="white" />
                    </div>
                    <div className="leading-tight">
                      <div className="font-display font-bold text-white text-lg">
                        24h
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-white/70">
                        Express print
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating accent shapes */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-6 -left-6 w-16 h-16 rounded-2xl glass-orange flex items-center justify-center"
            >
              <Sparkles className="w-7 h-7 text-[#FF8C42]" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-5 -right-4 glass rounded-full px-4 py-2 text-xs font-medium text-white"
            >
              ✦ Premium quality
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ============================================================
   KINETIC WORD - slides-in word animation
============================================================ */
function KineticWord({
  text,
  delay = 0,
  className = '',
}: {
  text: string
  delay?: number
  className?: string
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 60, skewY: 6 }}
      animate={{ opacity: 1, y: 0, skewY: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-block ${className}`}
    >
      {text}
    </motion.span>
  )
}

/* ============================================================
   SERVICES SECTION
============================================================ */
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
    desc: 'Indoor & outdoor signage — channel letters, light boxes, 3D logos — built to last and shine.',
    tag: 'Indoor + outdoor',
  },
  {
    icon: Printer,
    title: 'Banners & Many More',
    desc: 'Roll-up banners, vinyl, vehicle branding, flyers, business cards — if it prints, we supply it.',
    tag: 'Full range',
  },
]

function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28 px-4 sm:px-6">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#FF6B00]/8 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Header */}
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
          {/* Kinetic underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            className="mx-auto mt-4 h-1.5 w-40 sm:w-56 origin-left rounded-full bg-gradient-to-r from-[#FF6B00] via-[#FFA500] to-transparent"
          />
          <p className="mt-5 max-w-2xl mx-auto text-white/65 text-base sm:text-lg">
            From a single roll-up banner to a full exhibition takeover — we
            design, print, and supply it all with obsessive attention to detail.
          </p>
        </motion.div>

        {/* Grid of glassmorphic cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((service, idx) => (
            <ServiceCard key={service.title} service={service} index={idx} />
          ))}
        </div>

        {/* Inline CTA below services */}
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
      className="group relative glass rounded-2xl p-6 hover:glass-strong transition-all duration-300 cursor-pointer"
    >
      {/* Hover glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#FF6B00]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-md" />

      {/* Icon */}
      <div className="relative mb-5">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6B00]/25 to-[#FFA500]/10 border border-[#FF8C42]/30 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
          <Icon className="w-7 h-7 text-[#FF8C42]" />
        </div>
        <span className="absolute top-0 right-0 text-[10px] uppercase tracking-wider text-white/40 font-medium">
          0{index + 1}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-display font-bold text-xl text-white mb-2">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-white/60 leading-relaxed mb-4">
        {service.desc}
      </p>

      {/* Tag */}
      <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#FF8C42] font-medium glass-orange rounded-full px-3 py-1">
        <span className="w-1 h-1 rounded-full bg-[#FF6B00]" />
        {service.tag}
      </div>

      {/* Hover arrow */}
      <div className="mt-5 flex items-center gap-1.5 text-xs text-white/40 group-hover:text-[#FF8C42] transition-colors">
        <span>Enquire</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  )
}

/* ============================================================
   WHY CHOOSE US SECTION
============================================================ */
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
    desc: 'Design, proofing, production, and installation — one team, one point of contact, zero hand-off friction.',
  },
]

function WhyChooseUs() {
  return (
    <section id="why" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14 items-start">
          {/* Left - heading */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF8C42]" />
              <span className="text-xs font-medium tracking-wider uppercase text-white/70">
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
              doesn&apos;t just arrive on time — it arrives looking like it
              cost twice what you paid.
            </p>

            {/* Inline stats */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { value: '500+', label: 'Projects delivered' },
                { value: '24h', label: 'Express turnaround' },
                { value: '100%', label: 'In-house production' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass rounded-xl px-3 py-4 text-center"
                >
                  <div className="font-display font-bold text-2xl sm:text-3xl text-gradient-orange">
                    {stat.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-white/55 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - reasons list */}
          <div className="space-y-4">
            {reasons.map((reason, idx) => (
              <ReasonRow key={reason.title} reason={reason} index={idx} />
            ))}

            {/* Inline WhatsApp CTA card */}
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
                  Get a free quote and design consultation on WhatsApp — usually
                  replies within minutes.
                </p>
              </div>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#08080C] hover:bg-white/90 transition-colors px-5 py-2.5 font-semibold text-sm whitespace-nowrap"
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
      className="glass hover:glass-strong transition-all rounded-2xl p-5 sm:p-6 flex items-start gap-4 sm:gap-5 group"
    >
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6B00]/30 to-[#FFA500]/10 border border-[#FF8C42]/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-[#FF8C42]" />
      </div>
      <div className="flex-1">
        <h3 className="font-display font-semibold text-white text-lg mb-1.5">
          {reason.title}
        </h3>
        <p className="text-sm text-white/60 leading-relaxed">{reason.desc}</p>
      </div>
      <div className="font-display font-bold text-2xl text-white/10 group-hover:text-[#FF6B00]/40 transition-colors">
        0{index + 1}
      </div>
    </motion.div>
  )
}

/* ============================================================
   FINAL CTA SECTION
============================================================ */
function FinalCTA() {
  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl glass-strong p-8 sm:p-12 lg:p-16 text-center"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 -z-10 animate-gradient-pan bg-gradient-to-br from-[#FF6B00]/40 via-[#FF3D00]/30 to-[#FFA500]/40" />
          <div className="absolute inset-0 -z-10 bg-[#08080C]/55" />
          {/* Floating orbs */}
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-6 left-8 w-24 h-24 rounded-full bg-[#FF6B00]/30 blur-2xl"
          />
          <motion.div
            animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-6 right-8 w-32 h-32 rounded-full bg-[#FFA500]/30 blur-2xl"
          />

          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]" />
            </span>
            <span className="text-xs font-medium tracking-wider uppercase text-white">
              Let&apos;s build your brand
            </span>
          </div>

          <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05] max-w-3xl mx-auto">
            Ready to bring your{' '}
            <span className="text-gradient-orange">vision to life?</span>
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-white/75 text-base sm:text-lg">
            One message is all it takes. Tell us what you need — we&apos;ll
            handle the design, the print, and the supply. Fast.
          </p>

          {/* Massive WhatsApp button */}
          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center justify-center gap-3 mt-9 rounded-2xl bg-[#25D366] hover:bg-[#1FB855] transition-colors px-8 sm:px-12 py-5 sm:py-6 text-white glow-whatsapp overflow-hidden max-w-full"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-white/20 relative z-10 flex-shrink-0" />
            <span className="relative z-10 text-left leading-tight">
              <span className="block text-xs sm:text-sm font-medium opacity-90">
                Message Us on WhatsApp
              </span>
              <span className="block font-display font-bold text-xl sm:text-2xl">
                {WHATSAPP_DISPLAY}
              </span>
            </span>
          </motion.a>

          <p className="mt-5 text-xs text-white/55">
            Available Mon–Sat · Reply within minutes during business hours
          </p>
        </motion.div>
      </div>
    </section>
  )
}

/* ============================================================
   FOOTER
============================================================ */
function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#08080C] px-4 sm:px-6 py-10">
      <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="sm:col-span-2 lg:col-span-2">
          <a href="#top" className="flex items-center gap-2.5 mb-3 w-fit">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FFA500] flex items-center justify-center">
              <span className="font-display font-bold text-white text-lg">C</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-base tracking-tight text-white">
                CrownPrince
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#FF8C42] font-medium">
                Designs
              </span>
            </div>
          </a>
          <p className="text-sm text-white/55 max-w-sm leading-relaxed">
            Design, print &amp; supply — exhibition stands, billboards,
            signage, banners and everything in between. Built to elevate your
            brand.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white text-sm mb-3 uppercase tracking-wider">
            Services
          </h4>
          <ul className="space-y-2 text-sm text-white/55">
            <li>Exhibition Stands</li>
            <li>Billboards</li>
            <li>Signage</li>
            <li>Banners &amp; Print</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white text-sm mb-3 uppercase tracking-wider">
            Get in touch
          </h4>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 transition-colors px-4 py-2 text-sm text-white font-medium"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
        <span>
          © {new Date().getFullYear()} CrownPrince Designs. All rights reserved.
        </span>
        <span>Designed, printed &amp; supplied with intent.</span>
      </div>
    </footer>
  )
}

/* ============================================================
   FLOATING WHATSAPP BUTTON
============================================================ */
function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 group"
          aria-label="Chat with us on WhatsApp"
        >
          {/* Pulsing rings */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />

          {/* Button */}
          <div className="relative animate-float-bounce">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] flex items-center justify-center glow-whatsapp group-hover:scale-110 transition-transform">
              <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="white" />
            </div>

            {/* Tooltip */}
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 glass-strong rounded-xl px-3 py-2 whitespace-nowrap text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block">
              Chat with us!
              <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-white/20" />
            </div>

            {/* Notification dot */}
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FF6B00] border-2 border-[#08080C] flex items-center justify-center text-[10px] font-bold text-white">
              1
            </span>
          </div>
        </motion.a>
      )}
    </AnimatePresence>
  )
}

/* ============================================================
   MAIN PAGE
============================================================ */
export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#08080C]">
      {/* Top-level ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 -z-50">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A12] via-[#08080C] to-[#08080C]" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#FF6B00]/8 blur-[160px]" />
      </div>

      <Navbar />
      <main className="flex-1">
        <Hero />
        <KineticMarquee />
        <Services />
        <WhyChooseUs />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
