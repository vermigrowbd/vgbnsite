import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { site, img } from '../config/site'

const links = [['হোম', '#home'], ['আমাদের সম্পর্কে', '#about'], ['পণ্য', '#products'], ['উপকারিতা', '#benefits'],
  ['কীভাবে তৈরি', '#process'], ['গ্যালারি', '#gallery'], ['যোগাযোগ', '#contact']]

export function Logo({ light = true }) {
  return (
    <a href="#home" className={`flex items-center gap-3 font-display text-2xl font-extrabold ${light ? 'text-cream' : 'text-forest'}`} aria-label={`${site.brand} – হোম`}>
      <img src={img.logo} alt="ভার্মি গ্রো লোগো" className="w-11 h-11 rounded-full bg-white" />
      <span className="leading-none">ভার্মি <span className="text-leaf">গ্রো</span></span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? 'bg-forest shadow-lg' : 'bg-forest/40 backdrop-blur-sm'}`}>
      <nav className="max-w-7xl mx-auto px-5 h-[72px] flex items-center justify-between" aria-label="প্রধান মেনু">
        <Logo />
        <ul className="hidden xl:flex items-center gap-7 text-[15px] text-cream/90">
          {links.map(([l, h]) => <li key={h}><a href={h} className="hover:text-leaf transition-colors">{l}</a></li>)}
        </ul>
        <a href={`tel:${site.phones[0].tel}`} className="hidden xl:inline-flex items-center gap-2 bg-leaf text-forest px-5 py-2.5 font-semibold hover:bg-white transition-colors">
          <Phone size={16} /> অর্ডার করুন
        </a>
        <button className="xl:hidden text-cream p-2" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="মেনু খুলুন বা বন্ধ করুন">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="xl:hidden bg-forest border-t border-white/10 px-5 pb-6">
          <ul>{links.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-3 text-cream border-b border-white/10">{l}</a></li>)}</ul>
          <a href={`tel:${site.phones[0].tel}`} className="mt-5 block text-center bg-leaf text-forest py-3 font-semibold">অর্ডার করুন – {site.phones[0].display}</a>
        </div>
      )}
    </header>
  )
}
