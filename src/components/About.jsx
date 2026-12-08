import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { img, site } from '../config/site'
export default function About() {
  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14 items-center">
      <Reveal className="relative pb-10">
        <div className="aspect-[4/3] overflow-hidden rounded-tl-[110px] rounded-br-[110px]"><img src={img.factory} alt="ভার্মি গ্রো ভার্মি কম্পোস্ট উৎপাদন বেড" loading="lazy" className="w-full h-full object-cover" /></div>
        <div className="absolute bottom-0 right-2 sm:right-8 bg-leaf text-forest p-5 max-w-[240px] shadow-xl">
          <p className="font-display text-lg font-bold leading-snug">কেঁচো জৈব বর্জ্যকে বানায় প্রাণবন্ত মাটির খাদ্য।</p>
        </div>
      </Reveal>
      <Reveal delay={150}>
        <SectionHead label="আমাদের সম্পর্কে" title="স্বাস্থ্যবান মাটির জন্য প্রাকৃতিক ভার্মি কম্পোস্ট">
          ভার্মি গ্রো একটি ভার্মি কম্পোস্ট উৎপাদনকারী ব্র্যান্ড। আমাদের ফ্যাক্টরি {site.address.replace('ফ্যাক্টরি: ', '')}।
        </SectionHead>
        <div className="space-y-4 text-forest/80 text-lg -mt-4">
          <p><strong className="text-forest">কেন জৈব সার?</strong> জৈব পদার্থসমৃদ্ধ মাটি পানি ধরে রাখে, উপকারী জীবাণুকে বাঁচিয়ে রাখে এবং গাছের শিকড়কে বাড়তে সাহায্য করে।</p>
          <p><strong className="text-forest">মানের প্রতি অঙ্গীকার।</strong> যত্নসহকারে উৎপাদন, চালনি ও প্যাকেজিংয়ের মাধ্যমে প্রতিটি বস্তায় ভরসাযোগ্য মান নিশ্চিত করার চেষ্টা করি।</p>
          <p><strong className="text-forest">টেকসই কৃষি।</strong> জৈব উপকরণকে কাজে লাগিয়ে কৃষক, বাগানি ও নার্সারির জন্য প্রাকৃতিক সার সরবরাহ করাই আমাদের লক্ষ্য।</p>
        </div>
      </Reveal>
    </section>
  )
}
