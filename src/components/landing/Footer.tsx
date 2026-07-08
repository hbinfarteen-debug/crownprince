import { MessageCircle } from 'lucide-react'
import { WHATSAPP_LINK, WHATSAPP_DISPLAY } from '@/lib/constants'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#FF6B00]/40 bg-white px-4 sm:px-6 py-10">
      <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="sm:col-span-2 lg:col-span-2">
          <a href="#top" className="flex items-center mb-5 w-fit">
            <Image src="/logo.png" alt="CrownPrince Designs" width={180} height={48} className="h-[73px] w-auto object-contain" />
          </a>
          <p className="text-sm text-[#8B0000]/80 max-w-sm leading-relaxed">
            Design, print &amp; supply. Exhibition stands, billboards,
            signage, banners and everything in between. Built to elevate your
            brand.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-[#8B0000] text-sm mb-3 uppercase tracking-wider">
            Services
          </h4>
          <ul className="space-y-2 text-sm text-[#8B0000]/80">
            <li>Exhibition Stands</li>
            <li>Billboards</li>
            <li>Signage</li>
            <li>Banners &amp; Print</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-[#8B0000] text-sm mb-3 uppercase tracking-wider">
            Get in touch
          </h4>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 transition-colors px-4 py-2 text-sm text-[#8B0000] font-medium"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-[#8B0000]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8B0000]/70">
        <span>
          &copy; {new Date().getFullYear()} CrownPrince Designs. All rights reserved.
        </span>
        <span>Designed, printed &amp; supplied with intent.</span>
      </div>
    </footer>
  )
}
