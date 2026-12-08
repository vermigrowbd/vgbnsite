import { Phone, MessageCircle } from 'lucide-react'
import { site } from '../config/site'
import { waLink } from '../lib'
// মোবাইলে নিচে স্থির কল ও WhatsApp বাটন
export default function FloatingBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 lg:hidden shadow-[0_-6px_20px_rgba(0,0,0,.25)]">
      <a href={`tel:${site.phones[0].tel}`} className="flex items-center justify-center gap-2 bg-forest text-cream py-3.5 font-semibold"><Phone size={18} /> কল করুন</a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-leaf text-forest py-3.5 font-semibold"><MessageCircle size={18} /> WhatsApp</a>
    </div>
  )
}
