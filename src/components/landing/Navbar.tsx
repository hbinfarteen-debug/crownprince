'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/constants'
import Image from 'next/image'

export default function Navbar() {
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
          scrolled ? 'bg-white shadow-lg shadow-black/10' : 'bg-white/95 backdrop-blur-md shadow-md shadow-black/5'
        }`}
      >
        <a href="#top" className="flex items-center group">
          <Image src="/logo.png" alt="CrownPrince Designs" width={180} height={48} className="h-[65px] sm:h-[73px] w-auto object-contain" priority />
        </a>

        <div className="hidden md:flex items-center gap-7">
          {[
            { label: 'Services', href: '#services' },
            { label: 'Why Us', href: '#why' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-[#8B0000]/80 hover:text-[#8B0000] transition-colors group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B00] to-[#FFA500] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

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
