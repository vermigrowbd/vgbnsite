import { Leaf, Layers, Droplets, FlaskConical, Flower2, Recycle } from 'lucide-react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
const features = [
  [Leaf, 'মাটির পুষ্টি বৃদ্ধি', 'জৈব পদার্থ যোগ করে মাটির প্রাণ ফিরিয়ে আনতে সহায়ক।'],
  [Layers, 'মাটির গঠন উন্নত করে', 'শক্ত মাটি ঝুরঝুরে ও বেলে মাটি আঁটসাঁট করতে সাহায্য করে।'],
  [Droplets, 'পানি ধারণ ক্ষমতা বাড়ায়', 'জৈব পদার্থের কারণে মাটি তুলনামূলক বেশি সময় আর্দ্রতা ধরে রাখে।'],
  [FlaskConical, 'ফলন ও মান উন্নয়নে সহায়ক', 'গাছের জন্য প্রয়োজনীয় পুষ্টি উপাদান সরবরাহ করে।'],
  [Flower2, 'রাসায়নিকমুক্ত, জৈব সার', 'বাগান, ছাদ বাগান ও জমি – সব জায়গায় ব্যবহারযোগ্য।'],
  [Recycle, 'টেকসই কৃষির সহায়ক', 'জৈব বর্জ্যকে কাজে লাগিয়ে পরিবেশবান্ধব চাষে সহায়তা করে।'],
]
export default function Features() {
  return (
    <section id="benefits" className="py-24 bg-forest text-cream relative overflow-hidden">
      <div className="absolute inset-0 grain" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-5">
        <SectionHead light label="কেন ভার্মি গ্রো?" title="প্রাকৃতিক সুবিধা, যার ওপর দাঁড়াবে আপনার ফসল" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/15">
          {features.map(([Icon, t, d], k) => (
            <Reveal key={t} delay={k * 80} className="border-r border-b border-white/15 p-8 hover:bg-primary/30 transition-colors">
              <Icon className="text-leaf mb-5" size={32} />
              <h3 className="text-xl font-bold mb-2">{t}</h3>
              <p className="text-cream/75">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
