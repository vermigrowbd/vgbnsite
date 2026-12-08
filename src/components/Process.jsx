import { Apple, Bug, Package, Sprout } from 'lucide-react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
const steps = [[Apple, 'জৈব উপকরণ', 'নির্বাচিত জৈব পদার্থ সংগ্রহ ও প্রস্তুত করা হয়।'], [Bug, 'কেঁচোর মাধ্যমে কম্পোস্টিং', 'কেঁচো এগুলো খেয়ে পুষ্টিসমৃদ্ধ সারে রূপান্তর করে।'],
  [Package, 'পরিপক্ক ভার্মি কম্পোস্ট', 'পরিপক্ক সার চালনি করে প্যাকেট ও বস্তায় ভরা হয়।'], [Sprout, 'উর্বর মাটি', 'জমি বা টবে প্রয়োগে গাছের সুস্থ বৃদ্ধিতে সহায়তা করে।']]
export default function Process() {
  return (
    <section id="process" className="py-24 max-w-7xl mx-auto px-5">
      <SectionHead label="কীভাবে তৈরি হয়" title="জৈব বর্জ্য থেকে প্রাণবন্ত মাটি" />
      <div className="grid md:grid-cols-4 gap-6">
        {steps.map(([Icon, t, d], k) => (
          <Reveal key={t} delay={k * 150}>
            <div className="bg-white p-7 h-full border-t-4 border-leaf">
              <span className="font-display text-5xl text-forest/15 font-extrabold">{['০১', '০২', '০৩', '০৪'][k]}</span>
              <Icon className="text-primary my-3" size={34} />
              <h3 className="text-xl font-bold mb-2">{t}</h3>
              <p className="text-forest/75 text-[15px]">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
