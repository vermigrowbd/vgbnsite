import { MapPin } from 'lucide-react'
import { gallery, deliveries } from '../config/site'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
export default function Gallery() {
  return (
    <section id="gallery" className="py-24 max-w-7xl mx-auto px-5">
      <SectionHead label="সফল ডেলিভারি ও গ্যালারি" title="আমাদের উৎপাদন ও সরবরাহের কিছু মুহূর্ত">আপনাদের আস্থার জন্য ধন্যবাদ।</SectionHead>
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {deliveries.map((d, k) => (
          <Reveal key={d.qty} delay={k * 120} className="relative overflow-hidden bg-forest">
            <img src={d.image} alt={`${d.qty} ভার্মি কম্পোস্ট ডেলিভারি – ${d.place}`} loading="lazy" className="w-full h-72 sm:h-96 object-cover opacity-90" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest to-transparent p-6 text-cream">
              <p className="font-display text-4xl font-extrabold text-leaf">{d.qty} ডেলিভারি সম্পন্ন</p>
              <p className="flex items-center gap-2 mt-1"><MapPin size={18} />{d.place}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {gallery.map((g, k) => (
          <Reveal key={g.title} delay={k * 60} className="relative overflow-hidden aspect-square">
            <img src={g.image} alt={g.title} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            <span className="absolute bottom-0 inset-x-0 bg-forest/85 text-cream text-sm font-semibold px-3 py-2">{g.title}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
