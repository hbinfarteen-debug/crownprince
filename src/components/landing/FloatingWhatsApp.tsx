'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/constants'

export default function FloatingWhatsApp() {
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
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />

          <div className="relative animate-float-bounce">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] flex items-center justify-center glow-whatsapp group-hover:scale-110 transition-transform">
              <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="white" />
            </div>

            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 glass-strong rounded-xl px-3 py-2 whitespace-nowrap text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block">
              Chat with us!
              <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-white/20" />
            </div>

            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FF6B00] border-2 border-[#08080C] flex items-center justify-center text-[10px] font-bold text-white">
              1
            </span>
          </div>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
