import { nutrients } from '../config/site'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
export default function Nutrients() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead label="পুষ্টি উপাদান" title="আদর্শ ভার্মি কম্পোস্টে যেসব উপাদান থাকে">
          নিচের তথ্য আমাদের প্রকাশিত পোস্ট অনুযায়ী আদর্শ ১ কেজি কেঁচো কম্পোস্টের হিসাব। ব্যাচ ও উপকরণভেদে মান ভিন্ন হতে পারে।
        </SectionHead>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {nutrients.map(([n, v], k) => (
            <Reveal key={n} delay={k * 70}>
              <div className="bg-forest text-cream p-5 text-center h-full border-b-4 border-leaf">
                <p className="font-display text-3xl font-extrabold text-leaf">{v}</p>
                <p className="mt-1 text-sm">{n}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-forest/75">এছাড়া জৈব পদার্থ ২৮.৩২%, পানি ১৫–২৫% এবং ক্যালসিয়াম, আয়রন, জিংক ও কপারের মতো অন্যান্য উপাদান থাকে।</p>
      </div>
    </section>
  )
}
