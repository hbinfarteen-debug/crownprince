'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_LINK, WHATSAPP_DISPLAY } from '@/lib/constants'

export default function FinalCTA() {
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
          <div className="absolute inset-0 -z-10 animate-gradient-pan bg-gradient-to-br from-[#8B0000]/80 via-[#FF6B00]/40 to-[#A00010]/80" />
          <div className="absolute inset-0 -z-10 bg-[#8B0000]/30" />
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
            One message is all it takes. Tell us what you need, we will
            handle the design, the print, and the supply. Fast.
          </p>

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
            Available Mon&ndash;Sat &middot; Reply within minutes during business hours
          </p>
        </motion.div>
      </div>
    </section>
  )
}
