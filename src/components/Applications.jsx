import { applications } from '../config/site'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
export default function Applications() {
  return (
    <section className="py-24 bg-white/60">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead label="কোথায় ব্যবহার করবেন" title="যেকোনো ধরনের ফসলে ব্যবহার করুন" />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {applications.map(([t, src], k) => (
            <Reveal key={t} delay={k * 70}>
              <div className="group relative aspect-[4/3] overflow-hidden">
                <img src={src} alt={t} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/10 to-transparent" aria-hidden />
                <h3 className="absolute bottom-3 left-4 right-3 text-cream font-bold text-lg sm:text-xl">{t}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
