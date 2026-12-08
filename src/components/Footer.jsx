import { Facebook, Phone, MapPin, MessageCircle } from 'lucide-react'
import { site, products } from '../config/site'
import { waLink } from '../lib'
import { Logo } from './Navbar'
export default function Footer() {
  const toBn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])
  return (
    <footer className="bg-forest text-cream/80 pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-5 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div><Logo /><p className="mt-4 text-[15px]">{site.tagline}। মাটিতে ফিরুক প্রাণ, ফসলে বাড়তি ফলন।</p></div>
        <div><h3 className="text-cream font-bold mb-4">দ্রুত লিংক</h3>
          <ul className="space-y-2 text-[15px]">{[['আমাদের সম্পর্কে', '#about'], ['উপকারিতা', '#benefits'], ['কীভাবে তৈরি', '#process'], ['গ্যালারি', '#gallery'], ['প্রশ্নোত্তর', '#faq']].map(([l, h]) => <li key={h}><a className="hover:text-leaf" href={h}>{l}</a></li>)}</ul></div>
        <div><h3 className="text-cream font-bold mb-4">পণ্য</h3>
          <ul className="space-y-2 text-[15px]">{products.map((p) => <li key={p.id}><a className="hover:text-leaf" href="#products">{p.name}</a></li>)}</ul></div>
        <div><h3 className="text-cream font-bold mb-4">যোগাযোগ</h3>
          <ul className="space-y-3 text-[15px]">
            {site.phones.map((p) => <li key={p.tel}><a className="flex gap-2 hover:text-leaf" href={`tel:${p.tel}`}><Phone size={16} className="mt-1.5" />{p.display}</a></li>)}
            <li className="flex gap-2"><MapPin size={16} className="mt-1.5 shrink-0" />{site.address}</li>
            <li><a className="flex gap-2 hover:text-leaf" href={site.facebookUrl} target="_blank" rel="noopener noreferrer"><Facebook size={16} className="mt-1.5" />Facebook পেজ</a></li>
            <li><a className="flex gap-2 hover:text-leaf" href={waLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} className="mt-1.5" />WhatsApp</a></li>
          </ul></div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm">© {toBn(new Date().getFullYear())} {site.brand}। সর্বস্বত্ব সংরক্ষিত।</p>
    </footer>
  )
}
