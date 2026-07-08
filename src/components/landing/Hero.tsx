'use client'

import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  MessageCircle,
  Printer,
  Zap,
  Sparkles,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react'
import Image from 'next/image'
import { WHATSAPP_LINK, WHATSAPP_DISPLAY } from '@/lib/constants'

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

export default function Hero() {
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
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-10 left-[8%] w-[500px] h-[500px] rounded-full bg-[#FF6B00]/35 blur-[140px]" />
        <div className="absolute top-40 right-[5%] w-[400px] h-[400px] rounded-full bg-[#FFA500]/25 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 w-[350px] h-[350px] rounded-full bg-[#FF8C42]/20 blur-[110px]" />
        <div className="absolute inset-0 bg-grid opacity-50" />
      </div>

      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        <motion.div style={{ y: textY }} className="relative z-10">


          <h1 className="font-archivo-black uppercase leading-[0.95] tracking-tight text-[clamp(2.5rem,7vw,5.5rem)]">
            <KineticWord text="LET US" delay={0.1} />
            <br />
            <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <KineticWord text="DESIGN," delay={0.3} className="text-gradient-orange" />
              <KineticWord
                text="PRINT"
                delay={0.5}
                className="text-gradient-orange"
              />
              <KineticWord
                text="& SUPPLY"
                delay={0.7}
                className="text-gradient-orange"
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.95 }}
            className="mt-6 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed"
          >
            High-quality exhibition stands, billboards, signage, and banners
            tailored to elevate your brand. From concept to delivery, we make
            your vision impossible to ignore.
          </motion.p>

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

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.4 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/75"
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

        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <div className="relative animate-float-drift">
            <div className="relative glass-strong rounded-3xl p-3 sm:p-4">
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/banner.png"
                  alt="Creative professional working on a printing machine at CrownPrince Designs"
                  width={800}
                  height={920}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#8B0000]/80 via-transparent to-[#8B0000]/10" />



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
              &#10022; Premium quality
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
