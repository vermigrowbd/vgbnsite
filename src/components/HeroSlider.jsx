import { useState, useEffect, useRef, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { slides, img } from '../config/site'
import { WhatsAppButton } from './Buttons'

export default function HeroSlider() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touch = useRef(null)
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const go = useCallback((n) => setI((n + slides.length) % slides.length), [])

  useEffect(() => {
    if (paused || reduce) return
    const t = setTimeout(() => go(i + 1), 6500)
    return () => clearTimeout(t)
  }, [i, paused, reduce, go])

  const onEnd = (e) => {
    if (touch.current == null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1))
    touch.current = null
  }

  return (
    <section id="home" className="relative bg-forest text-cream overflow-hidden pt-[72px]" aria-roledescription="স্লাইডার" aria-label="ভার্মি গ্রো স্লাইডার"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }} onTouchEnd={onEnd}>
      <div className="absolute inset-0 grain" aria-hidden />
      <div className="absolute -left-40 top-20 w-[560px] h-[560px] rounded-full bg-primary/40 blur-3xl" aria-hidden />
      <div className="relative">
        {slides.map((s, idx) => (
          <div key={s.id} aria-hidden={idx !== i}
            className={`transition-opacity duration-700 ${idx === i ? 'opacity-100 relative' : 'opacity-0 absolute inset-0 pointer-events-none'}`}>
            <div className="max-w-7xl mx-auto px-5 py-12 lg:py-20 grid lg:grid-cols-12 gap-10 items-center min-h-[640px] lg:min-h-[700px]">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <p className="inline-block border border-leaf/60 text-leaf px-4 py-1 text-sm font-semibold mb-5">{s.badge}</p>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold">
                  {s.title}<br /><span className="text-leaf">{s.accent}</span>
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-cream/85 max-w-xl">{s.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#products" className="inline-flex items-center gap-2 bg-leaf text-forest px-7 py-3.5 font-semibold hover:bg-white transition-colors">আমাদের পণ্য দেখুন</a>
                  <WhatsAppButton variant="outline" className="text-cream">বাল্ক অর্ডারে যোগাযোগ</WhatsAppButton>
                </div>
              </div>
              <div className="lg:col-span-6 order-1 lg:order-2 relative">
                <div className="absolute -inset-3 translate-x-3 translate-y-3 border-2 border-leaf/50 rounded-tl-[90px] rounded-br-[90px]" aria-hidden />
                <div className="relative aspect-[4/3] overflow-hidden rounded-tl-[90px] rounded-br-[90px] bg-primary">
                  <img src={s.image} alt={s.accent} loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`w-full h-full object-cover ${idx === i && !reduce ? 'kb' : ''}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/50 to-transparent" aria-hidden />
                </div>
                {s.showBag && <img src={img.bag} alt="ভার্মি গ্রো ভার্মি কম্পোস্ট ব্যাগ" className="absolute -bottom-6 -left-2 sm:-left-8 w-28 sm:w-40 -rotate-6 drop-shadow-[0_18px_24px_rgba(0,0,0,.5)]" />}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-5 inset-x-0 z-10 flex items-center justify-center gap-4">
        <button onClick={() => go(i - 1)} aria-label="আগের স্লাইড" className="p-2 border border-cream/40 hover:bg-cream hover:text-forest transition-colors"><ChevronLeft size={18} /></button>
        <div className="flex gap-2">
          {slides.map((s, idx) => (
            <button key={s.id} onClick={() => go(idx)} aria-label={`স্লাইড ${idx + 1}`} aria-current={idx === i}
              className={`h-1.5 transition-all ${idx === i ? 'w-10 bg-leaf' : 'w-5 bg-cream/40'}`} />
          ))}
        </div>
        <button onClick={() => go(i + 1)} aria-label="পরের স্লাইড" className="p-2 border border-cream/40 hover:bg-cream hover:text-forest transition-colors"><ChevronRight size={18} /></button>
      </div>
    </section>
  )
}
