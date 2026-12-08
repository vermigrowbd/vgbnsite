import { Package, Sprout } from 'lucide-react'
import { WhatsAppButton, CallButton } from './Buttons'
import { productMessage } from '../lib'
export default function ProductCard({ product: p }) {
  return (
    <article className="group bg-white flex flex-col border border-forest/10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 h-full">
      <div className={`aspect-[4/3] overflow-hidden grid place-items-center ${p.contain ? 'bg-cream' : 'bg-forest'}`}>
        <img src={p.image} alt={p.name} loading="lazy" className={p.contain ? 'h-[92%] object-contain group-hover:scale-105 transition-transform duration-700' : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-700'} />
      </div>
      <div className="p-6 flex flex-col grow">
        <h3 className="text-2xl font-bold">{p.name}</h3>
        <p className="mt-2 text-forest/75">{p.description}</p>
        <ul className="mt-4 space-y-2 text-[15px]">
          <li className="flex gap-2"><Package size={17} className="mt-1.5 text-primary shrink-0" /><span><b>প্যাকেট:</b> {p.packaging}</span></li>
          <li className="flex gap-2"><Sprout size={17} className="mt-1.5 text-primary shrink-0" /><span><b>ব্যবহার:</b> {p.application}</span></li>
        </ul>
        <p className="mt-4 text-sm text-forest/60">দাম জানতে কল বা মেসেজ করুন।</p>
        <div className="mt-auto pt-5 grid gap-2">
          <WhatsAppButton variant="dark" message={productMessage(p)}>অর্ডার / দাম জানুন</WhatsAppButton>
          <CallButton variant="outline" className="text-forest" />
        </div>
      </div>
    </article>
  )
}
