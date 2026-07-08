import { Sparkles } from 'lucide-react'

export default function KineticMarquee() {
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
