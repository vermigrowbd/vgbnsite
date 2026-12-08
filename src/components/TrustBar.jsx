import { Leaf, Sprout, FlaskConical, Truck } from 'lucide-react'
import Reveal from './Reveal'
const items = [[Leaf, '১০০% প্রাকৃতিক', 'কেঁচোর মাধ্যমে উৎপাদিত'], [FlaskConical, 'রাসায়নিকমুক্ত', 'সম্পূর্ণ অর্গানিক সার'],
  [Sprout, 'সব ধরনের চাষে', 'ছাদ বাগান থেকে ফসলি জমি'], [Truck, 'পাইকারি ও বাল্ক', 'খুচরা থেকে টন সরবরাহ']]
export default function TrustBar() {
  return (
    <section className="bg-cream border-b border-forest/10" aria-label="আমাদের বৈশিষ্ট্য">
      <Reveal className="max-w-7xl mx-auto px-5 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(([Icon, t, d]) => (
          <div key={t} className="flex items-center gap-3">
            <span className="shrink-0 grid place-items-center w-12 h-12 bg-forest text-leaf rounded-tl-2xl rounded-br-2xl"><Icon size={22} /></span>
            <div><p className="font-bold leading-tight">{t}</p><p className="text-sm text-forest/70">{d}</p></div>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
