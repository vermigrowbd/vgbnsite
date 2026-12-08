import { MessageCircle, Phone } from 'lucide-react'
import { site } from '../config/site'
import { waLink } from '../lib'

const base = 'inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold transition-colors'
const v = { solid: 'bg-leaf text-forest hover:bg-white', dark: 'bg-forest text-cream hover:bg-primary', outline: 'border border-current hover:bg-cream hover:text-forest' }

// পুনঃব্যবহারযোগ্য WhatsApp বাটন – message দিলে পণ্যভিত্তিক মেসেজ যাবে
export function WhatsAppButton({ message, children = 'WhatsApp-এ মেসেজ করুন', variant = 'solid', className = '' }) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`${base} ${v[variant]} ${className}`}>
      <MessageCircle size={18} aria-hidden /> {children}
    </a>
  )
}
export function CallButton({ index = 0, variant = 'outline', className = '', children }) {
  const p = site.phones[index]
  return (
    <a href={`tel:${p.tel}`} className={`${base} ${v[variant]} ${className}`}>
      <Phone size={18} aria-hidden /> {children || `কল করুন: ${p.display}`}
    </a>
  )
}
